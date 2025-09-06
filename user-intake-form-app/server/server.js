const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root', // <-- change this to your MySQL password
    database: 'surveydb'
});

const JWT_SECRET = 'your_jwt_secret'; // Change to a strong secret in production

// Registration endpoint
app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Missing fields' });
    const hashedPassword = await bcrypt.hash(password, 10);
    db.query('INSERT INTO users_auth (username, password) VALUES (?, ?)', [username, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'User registered' });
    });
});

// Login endpoint
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    db.query('SELECT * FROM users_auth WHERE username = ?', [username], async (err, results) => {
        if (err || results.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
        const user = results[0];
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
        const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    });
});

// JWT middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);
    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
}

// Protect survey submission
app.post('/api/submit', authenticateToken, (req, res) => {
    const { name, age, gender, healthIssues, income, expenses } = req.body;
    const user_id = req.user.id;
    const sql = 'INSERT INTO users (name, age, gender, healthIssues, income, expenses, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [name, age, gender, healthIssues, income, expenses, user_id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ name, age, gender, healthIssues, income, expenses });
    });
});

// Get surveys for logged-in user
app.get('/api/surveys', authenticateToken, (req, res) => {
    const user_id = req.user.id;
    db.query('SELECT * FROM users WHERE user_id = ?', [user_id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ surveys: results });
    });
});

app.listen(5000, () => console.log('Server running on port 5000'));