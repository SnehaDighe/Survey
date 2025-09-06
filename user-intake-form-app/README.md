# User Intake Form Application

This project is a user intake form application built with React and styled using Tailwind CSS. It collects demographic, health, and financial information from users and allows them to review their submitted responses.

## Features

- Responsive design using Tailwind CSS
- User-friendly intake form
- Review page to display submitted responses
- TypeScript for type safety

## Project Structure

```
user-intake-form-app
├── src
│   ├── components
│   │   ├── Form.tsx
│   │   ├── Question.tsx
│   │   ├── Review.tsx
│   │   └── SubmitButton.tsx
│   ├── pages
│   │   ├── IntakeFormPage.tsx
│   │   └── ReviewPage.tsx
│   ├── types
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.tsx
│   └── tailwind.css
├── public
│   └── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd user-intake-form-app
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the development server, run:
```
npm start
```
Open your browser and navigate to `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.