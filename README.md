# Notes App

A modern, lightweight notes application built with React and Vite. Organize your notes into color-coded groups and store them safely in your browser's local storage.

## Features

- **Group Management** - Create and organize notes into customizable groups
- **Color-Coded Groups** - Assign custom colors to each group for better organization
- **Local Storage** - All notes are saved locally in your browser (no backend required)
- **Fast & Responsive** - Built with React and Vite for optimal performance
- **Clean UI** - Simple and intuitive user interface

## Tech Stack

- **Frontend Framework** - React 19
- **Build Tool** - Vite
- **Code Quality** - ESLint
- **Storage** - Browser Local Storage

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd notes-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5175/`

## Available Scripts

- **`npm run dev`** - Start the development server
- **`npm run build`** - Build the project for production
- **`npm run lint`** - Run ESLint to check code quality
- **`npm run preview`** - Preview the production build locally

## Usage

1. **Create a Group** - Click the button to create a new group and give it a name
2. **Choose a Color** - Select a color for your group
3. **Add Notes** - Select a group and add notes to organize your thoughts
4. **Manage Notes** - View, edit, or delete notes within each group

All your data is automatically saved to your browser's local storage.

## Project Structure

```
notes-app/
├── src/
│   ├── App.jsx           # Main application component
│   ├── App.css           # Application styles
│   ├── main.jsx          # Entry point
│   └── assets/           # Static assets
├── vite.config.js        # Vite configuration
├── eslint.config.js      # ESLint rules
├── package.json          # Project dependencies
└── README.md             # This file
```

## License

This project is open source and available under the MIT License.
