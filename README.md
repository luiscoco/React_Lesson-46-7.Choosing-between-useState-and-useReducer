# React settings sample: useState vs useReducer

Small React + Vite project that shows a simple example of when `useState`
is fine and when `useReducer` can be nicer.

## How to run

1. Make sure you have **Node.js 18+** installed.
2. In a terminal, go to this folder and run:

   ```bash
   npm install
   npm run dev
   ```

3. Open the URL that Vite prints in the terminal (usually http://localhost:5173).

You will see two cards:

- **SimpleSettings** uses `useState` with two independent values.
- **AdvancedSettings** uses `useReducer` with a single settings object and
  a reducer that handles different actions.

## Verify the application

<img width="937" height="554" alt="image" src="https://github.com/user-attachments/assets/d0299908-9344-4c2e-b047-c8bdd5f3c60a" />
