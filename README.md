# Taskflow — Ramya G

A beginner-friendly implementation of InternCircle Project 2: Interactive To-Do List with LocalStorage.

## Files
- `index.html` — page structure
- `style.css` — dark responsive design
- `app.js` — add, complete, delete, filter and save tasks

## Run it
1. Extract this ZIP.
2. Open the `ramya-todo-project` folder in VS Code.
3. Open Extensions with Ctrl+Shift+X and install **Live Server**.
4. Right-click `index.html` and select **Open with Live Server**.
5. Add a task, refresh the page, and check that the task is still there.

## How saving works
- Tasks are stored in a JavaScript array named `tasks`.
- `saveTasks()` converts that array to JSON text using `JSON.stringify()` and stores it in browser `localStorage`.
- `loadTasks()` reads it back with `JSON.parse()` when the page opens.
- `renderTasks()` redraws the list from the array after each change.

## Before submitting
- Read the code and make sure you can explain the main functions.
- Test adding, completing, deleting, filtering and clearing completed tasks.
- Refresh the page to verify saved tasks remain.
- Test at phone and desktop widths.
- Publish the folder using GitHub Pages.
- Submit the live app link, GitHub repository link and a short explanation of how data is saved and loaded in InternCircle My Tasks.
- The browser stores tasks on the current device/browser; it does not sync them between devices.
