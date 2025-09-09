# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# React Side Effects Demo App

This is a small React application built as part of Flatiron's Course 5, Module 1: Side Effects in React. It demonstrates how to manage common side effects using the `useEffect` hook.

## 🧠 Features Implemented

This app implements three distinct side effects using separate `useEffect` hooks:

1. **Document Title Update**
   - Updates the browser tab title to `Welcome, [username]` whenever the input value changes.
   
2. **User Data Fetching**
   - On initial component mount, fetches user data from the public JSONPlaceholder API and displays it below the input.
   - Endpoint: `https://jsonplaceholder.typicode.com/users/1`

3. **Click Event Listener**
   - Logs a message to the console whenever the user clicks anywhere on the window.
   - The listener is cleaned up on component unmount to prevent memory leaks.

## 🛠️ Technologies Used

- React
- Vite (for dev server and bundling)
- ESLint (to be configured)
- Prettier (already configured)

## 📦 Getting Started

1. Clone the repository or create a new local project:
   ```
   npm create vite@latest useeffect-side-effects --template react
   cd useeffect-side-effects
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open the browser and visit: `http://localhost:5173`

## 💡 Educational Purpose

This project follows best practices from Flatiron School’s curriculum, including:
- Writing separate useEffect hooks for logically distinct effects
- Providing cleanup functions to avoid memory leaks
- Using meaningful Git commits and descriptive comments
- Keeping the component modular and clear

## ✍️ Author

Will Albeck — Flatiron Software Engineering Student

## 🔗 Resources

- [React Docs: useEffect](https://reactjs.org/docs/hooks-effect.html)
- [LogRocket: useEffect cleanup functions](https://blog.logrocket.com/understanding-react-useeffect-cleanup-function/)