import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Form from './components/Form';
import ReviewPage from './pages/ReviewPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import Navbar from './components/Navbar';

function PrivateRoute({ children, ...rest }: any) {
    const token = localStorage.getItem('token');
    return (
        <Route
            {...rest}
            render={({ location }) =>
                token ? (
                    children
                ) : (
                    <Redirect
                        to={{
                            pathname: "/login",
                            state: { from: location }
                        }}
                    />
                )
            }
        />
    );
}

function App() {
    return (
        <Router>
            <Navbar />
            <Switch>
                <Route path="/login" component={LoginPage} />
                <Route path="/register" component={RegisterPage} />
                <PrivateRoute exact path="/">
                    <Form />
                </PrivateRoute>
                <PrivateRoute path="/review">
                    <ReviewPage />
                </PrivateRoute>
                <PrivateRoute path="/profile">
                    <ProfilePage />
                </PrivateRoute>
            </Switch>
        </Router>
    );
}

export default App;