# Task List (مهامي)

A simple task manager built with React. Add, edit, delete and complete tasks, filter them by status, and keep them saved between visits.

**Live demo:** https://sarah-react-todo-app.netlify.app

## Features

- Add, edit and delete tasks
- Mark tasks as completed or not completed
- Filter tasks: all, completed, not completed
- Confirmation dialog before deleting a task
- Success alerts after every action
- Tasks are saved in the browser, so they stay after a refresh

## Built with

- React (function components and hooks)
- Vite
- Material UI (MUI)
- Context API for shared state
- `useState` and `useEffect`
- `localStorage` for saving tasks
- Netlify for deployment

## What I practiced

- Managing state with `useState` and sharing it with Context
- Splitting the UI into small reusable components
- Updating arrays immutably with `map`, `filter` and the spread operator
- Syncing state with `localStorage` using `useEffect`
- Building and deploying a React app

## Run it locally

Requires Node.js 20.19 or newer.

```bash
git clone https://github.com/SarahStars/sarah-react-todo-app.git
cd sarah-react-todo-app
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Author

Sarah — [GitHub](https://github.com/SarahStars)
