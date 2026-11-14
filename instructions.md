# DCIT323 Lab 2: Study Planner

Git and JavaScript Essentials

| | |
| --- | --- |
| Due | Released Wednesday 9:30am · Due Saturday 11:59pm |
| Weight | Part of Weekly labs (20% of the course) |
| Work | Individual |
| Total | 100 marks, plus up to 10 bonus |

## Overview

In Week 1 you cloned a repository, committed a change and pushed it. This week you use Git the way a developer does on a real project: you will build a **study planner** that lets a student add tasks for their courses, mark them done, filter and sort them, and see live statistics.

The page itself is given to you, unstyled. Styling is not marked; HTML and CSS come later in the course. All the marks are for **Git** and **JavaScript**. Next week you will convert this lab to TypeScript, so write it carefully.

By the end of this lab you will be able to:

- Use branches, merges and a resolved merge conflict in a real repository.
- Use a remote from two clones of the same repository with push, pull and clone.
- Write pure functions that work on an array of objects without changing it.
- Use closures, callbacks and the array methods map, filter, sort and reduce.
- Build a page that renders from a single state object and reacts to events.

## What you are given

Accept the Lab 2 assignment on LabClassroom. It creates a private repository for you that already contains these starter files.

| File | What it is | Do you edit it? |
| --- | --- | --- |
| `index.html` | The planner page: a form, filter controls, a task list and a stats area, each with the ids you need | Only to add the challenge features |
| `logic.js` | Empty function stubs, with a comment above each describing exactly what it must do | Yes: Part 2 |
| `app.js` | An empty file, already linked from `index.html` | Yes: Part 3 |
| `README.md` | The headings your README must fill in | Yes |
| `instructions.md` | This file | No |

You do not need Node.js or any install. Open `index.html` directly in the browser.

### The ids in index.html

| id | Element | What it is for |
| --- | --- | --- |
| `task-form` | `<form>` | The add-a-task form |
| `title` | `<input>` | Task title |
| `course` | `<input>` | Course code, e.g. `DCIT323` |
| `due` | `<input type="date">` | Due date; its value is already `YYYY-MM-DD` |
| `priority` | `<select>` | `low`, `medium` or `high` |
| `errors` | `<div>` | Where the validation messages go |
| `filter-status` | `<select>` | `all`, `pending` or `done` |
| `filter-course` | `<select>` | `all`, plus the courses that appear in the tasks (you add these) |
| `search` | `<input type="search">` | The title search |
| `sort-by` | `<select>` | `due`, `priority` or `title` |
| `task-list` | `<ul>` | The tasks, one `<li>` each |
| `stats` | `<div>` | The live statistics |

`logic.js` is loaded before `app.js`, so `app.js` can call every function in `logic.js`.

## Rules for every part

1. **No libraries or frameworks.** Plain JavaScript only.
2. **logic.js never touches the page.** No `document`, no `console.log` left in, no `Date.now()` or `new Date()` with no arguments: today's date is always passed in as a parameter. Turning a date string you were given into a Date is fine.
3. **Never change an input.** Every function in `logic.js` returns a new array or object. Remember that `sort` changes the array it is called on.
4. **No global variables in app.js** except one `state` object. Functions are fine: `render()`, helpers, and the id generator you make with `createIdGenerator`.
5. **Never use innerHTML with anything the user typed.** Use `textContent` and `createElement`.
6. **Use const by default** and let only when a value is reassigned. No var.
7. **Do not change the function names or parameters** in `logic.js`: your functions are marked against this exact specification.

## Part 1: Git (23 marks)

Clone the repository LabClassroom created for you and do all your work in it.

1. **Start clean.** Add a `.gitignore` that ignores `.DS_Store`, `*.log` and `node_modules/`. Commit it on main.
2. **Check the starter files.** Open `index.html` in your browser and make sure it loads.
3. **One branch per part.** Do Part 2 on a branch called `logic` and Part 3 on a branch called `ui`. Merge each into main when it works, with `git merge --no-ff logic` and `git merge --no-ff ui`, so every merge leaves a merge commit. Do not delete the branches until you have been marked.
4. **Commit small and often.** At least 12 commits in total, each doing one thing, each message starting with a capital-letter verb (`Add`, `Fix`, `Update`) and saying what changed, for example `Add validateTask`. Messages like `stuff`, `changes` or `final` lose marks. Git's own `Merge branch ...` messages are fine.
5. **Create and resolve a merge conflict on purpose.**
   - First, on main, create the branch without switching to it: `git branch title`.
   - On main, change the `<h1>` text in `index.html` and commit.
   - Switch to `title`, change the same `<h1>` to something different and commit.
   - Switch back to main and merge `title` into main. Git will report a conflict.
   - Resolve it, then commit.
   - In your README, paste the conflict markers Git showed you and explain in two or three sentences what you chose and why.
6. **Work from a second clone.** Clone your assignment repository a second time, into a different folder on your own computer (for example `lab2-second-clone`). Make one commit in the second clone, `Add note from second clone`, and push. Back in your original folder, run `git pull` and confirm the commit arrives. In your README, say which folder your second clone was in and paste the output of `git log --oneline -5` from your original folder after the pull.
7. **Push everything**, all branches included: `git push --all`.

Your commit history is part of your submission. It should tell the story of how you built the planner.

## Part 2: The logic (38 marks)

Work on the `logic` branch, in `logic.js` only. Test every function yourself as you go: call it in the browser Console with a few sample tasks and check the result against the table below. Your functions are marked against this specification, including edge cases, and the marker also reads your code for the rules above.

### The data model

Every task is an object with exactly these keys:

```js
{
  id: 1,                 // number, unique, never changes
  title: "Read chapter 3", // string, 3 to 60 characters after trimming
  course: "DCIT323",     // string: 4 capital letters then 3 digits
  due: "2026-11-20",     // string in YYYY-MM-DD format
  priority: "high",      // "low", "medium" or "high"
  done: false            // boolean
}
```

Dates are compared as strings. Because the format is fixed, `"2026-11-20" < "2026-12-01"` is true, so you do not need the Date object.

### The functions

| Function | Returns | Requirements |
| --- | --- | --- |
| `createIdGenerator(start)` | A function | Uses a closure. Each call of the returned function gives the next number, beginning at `start` (default 1). Two generators never share a count. |
| `validateTask(input)` | An array of error messages | Empty array when valid. One clear message per problem, e.g. `"Title must be 3 to 60 characters"`. Checks every field except `id` and `done`. Trims the title before checking. Only the number of messages is marked, not their exact wording. |
| `createTask(input, nextId)` | A task object | `nextId` is a function from `createIdGenerator`. Trims the title, sets `done` to false. Does not validate: the caller validates first. |
| `addTask(tasks, task)` | A new array | The new task goes at the end. The original array is unchanged. |
| `toggleTask(tasks, id)` | A new array | Flips `done` on the matching task, as a new object. All other tasks are unchanged. An unknown id returns an equal copy. |
| `deleteTask(tasks, id)` | A new array | Without the matching task. |
| `updateTask(tasks, id, changes)` | A new array | Merges `changes` into the matching task. The `id` can never be changed, even if `changes` contains one. |
| `isOverdue(task, today)` | true or false | True only if the task is not done and its due date is before `today`. |
| `filterTasks(tasks, options)` | A new array | `options` has `status` (`"all"`, `"pending"` or `"done"`), `course` (a code, or `"all"`) and `query` (text). The query matches anywhere in the title, ignoring case and surrounding spaces. All three conditions apply together. |
| `sortTasks(tasks, by)` | A new array | `by` is `"due"`, `"priority"` or `"title"`. Priority puts high before medium before low. Ties are broken by due date, then by title. The original array keeps its order. |
| `getStats(tasks, today)` | An object | `{ total, done, pending, overdue, percentDone, byCourse }`. `percentDone` is a whole number (use Math.round), and 0 when there are no tasks. `byCourse` counts tasks per course, e.g. `{ DCIT323: 3, DCIT301: 1 }`. Must use `reduce` at least once. |

### Things the marker will check

- No function changes its input: test this yourself with `console.log` before and after, then remove the logs.
- Empty arrays, unknown ids and a query of only spaces all behave sensibly.
- `filter`, `map` and `reduce` are used where they fit, instead of manual loops that build arrays by hand.
- Function names, parameters and return shapes match the table exactly.

## Part 3: The page (33 marks)

Work on the `ui` branch, in `app.js`. Every change to the data must go through your functions from `logic.js`.

### One state, one render

Keep everything the page shows in a single object:

```js
const state = {
  tasks: [],
  filter: { status: "all", course: "all", query: "" },
  sortBy: "due"
};
```

Write one `render()` function that clears the task list and the stats area, then draws them again from `state`. After any change, update `state` and call `render()`. Never edit a single task's element directly.

### Requirements

1. **Add a task.** Submitting the form validates the input with `validateTask`. If there are errors, show every message in the error area and keep what the user typed. If it is valid, create and add the task, clear the form, and render. The page must not reload.
2. **Show each task** with its title, course, due date and priority, and a Done button and a Delete button. Done tasks look different (for example, struck through). Overdue tasks are marked as overdue.
3. **Use one listener for the whole list.** Attach a single click listener to the list, not one per button. Store each task's id on its element in a `data-id` attribute, and use `event.target` to work out which button was clicked and for which task.
4. **Filter, search and sort.** The status and course dropdowns, the search box and the sort dropdown all update `state` and re-render. Search updates as the user types. The course dropdown lists only the courses that actually appear in the tasks.
5. **Live statistics.** The stats area shows total, done, pending, overdue and percentage done, from `getStats`, and updates after every change.
6. **Keyboard support.** Enter in any form field submits the form. Escape clears the form and the error messages.
7. **Empty states.** When there are no tasks, or none match the filters, show a helpful message instead of an empty list.

Today's date must come from one place in `app.js` and be passed into `isOverdue` and `getStats`.

### Page structure

Build your page with exactly this structure:

- Each task is an `<li>` in `#task-list`, with `data-id` set to the task's id.
- Its buttons have `data-action="done"` and `data-action="delete"`.
- The `<li>` shows the task's title, course, due date and priority as text.
- A done task's `<li>` has the class `done`. An overdue task's `<li>` has the class `overdue`.
- Each validation message is its own element (for example a `<p>`) inside `#errors`.
- The empty-state message is an `<li>` with the class `empty` inside `#task-list`.
- The options you add to `#filter-course` have the course code as their `value`.
- In `#stats`, each number is in its own element with a `data-stat` attribute: `total`, `done`, `pending`, `overdue` or `percentDone`. For example `<span data-stat="total">3</span>`.
- Attach listeners with `addEventListener`, not `onclick`.
- Get today's date from `new Date()`, for example `new Date().toISOString().slice(0, 10)`.

## Challenge (up to 10 bonus marks)

Only attempt these once Parts 1 to 3 are complete. Do them on a branch called `challenge`, made from main after `ui` is merged. Bonus marks cannot take your total above 100.

| Challenge | Marks | What it needs |
| --- | --- | --- |
| Edit a task | 3 | An Edit button switches that task to edit mode with its fields filled in. Saving validates and uses `updateTask`; Escape cancels. |
| Undo | 3 | An Undo button that reverses the last change, up to 5 steps back. Keep copies of earlier `tasks` arrays; this only works if your functions never change their input. |
| Remember tasks | 2 | Tasks are still there after the page is reloaded. Research `localStorage` and `JSON.stringify`; neither was covered in the lecture. |
| Due soon | 2 | Tasks due within the next 2 days, and not done, are highlighted. Write a pure function `isDueSoon(task, today, days)` in `logic.js` with its own checks added to your README. |

Follow these requirements for each challenge:

- **Edit a task.** The Edit button has `data-action="edit"`. In edit mode, that task's `<li>` holds an input for each field with `data-field="title"`, `data-field="course"`, `data-field="due"` and `data-field="priority"` (a `<select>`), filled in with the task's values, and a button with `data-action="save"`. Saving validates with `validateTask`: if there are errors, show them in `#errors` and stay in edit mode; if not, save with `updateTask` and render. Escape in an edit field cancels without changing the task.
- **Undo.** Add a button with `id="undo"` to `index.html`, outside the task list. Each click reverses the last change to the tasks (an add, Done, Delete or edit), up to 5 steps back. More clicks do nothing.
- **Remember tasks.** Save the tasks in `localStorage` after every change and load them when the page opens. A task added after a reload must still get an id that no other task has.
- **Due soon.** `isDueSoon(task, today, days)` is true only if the task is not done and its due date is between `today` and `days` days after it, both included: with today `"2026-11-15"` and `days` 2, tasks due on the 15th, 16th and 17th are due soon. Overdue tasks are not. Give a due-soon task's `<li>` the class `due-soon`, using `days` = 2.

## Process journal (6 marks)

Three short pages, **handwritten** on paper. Write your name, student ID and the date at the top of each page. Photograph or scan each one, save them in a `journal/` folder in your repository as `page1`, `page2` and `page3` (`.jpg` or `.png`, for example `journal/page1.jpg`), and link them from your README.

### Page 1: Your plan (2 marks)

Do this **before** you start Part 3. Sketch your `state` object, then write the steps that happen, in order, when a user clicks a task's Done button: from the click to the updated screen. Commit the photo before your first commit on the `ui` branch.

### Page 2: A hand trace (2 marks)

Build four sample tasks from the **last digit of your student ID**, called *d* below. Take today as `"2026-11-15"`.

| Task | Title | Course | Due | Priority (d even) | Priority (d odd) |
| --- | --- | --- | --- | --- | --- |
| A | Read chapter 3 | DCIT323 | 2026-11-1*d* | high | low |
| B | Lab report | DCIT301 | 2026-11-20 | low | high |
| C | Quiz revision | DCIT323 | 2026-11-12 | medium | high |
| D | Group meeting | DCIT305 | 2026-11-1X, where X = 9 − d | high | medium |

If *d* is 0 to 4, task C is done; if *d* is 5 to 9, task B is done. All other tasks are not done.

By hand, and **without running your code first**, work out:

1. The order `sortTasks(tasks, "priority")` returns, applying the tie-break rules step by step.
2. The full object `getStats(tasks, "2026-11-15")` returns.

Then run your code on the same tasks. Add a screenshot of the result to your README, and say whether it matched your trace. If it didn't, explain which one was wrong and why. An honest mismatch you explain is worth more than a perfect page that doesn't match your code.

### Page 3: Your Git graph (2 marks)

Draw your repository's history by hand: every branch, every merge, and the merge conflict commit, with the main commit messages. Then run `git log --graph --oneline --all` and add a screenshot beside it in your README. The two should match. Commits you make after taking the screenshot, such as README edits, don't need to be in the drawing.

The journal is checked against your code and your Git history. Pages that don't match your own work, or that are typed instead of handwritten, get no marks.

## Submission

To submit, push all your branches to your assignment repository before the deadline. Whatever is on GitHub at the deadline is what gets marked. Late submissions lose 10% per day unless permission was given in advance.

Your repository must contain a `README.md` with:

1. Your name and student ID.
2. **What works:** which requirements and challenges you completed, and anything that does not work.
3. **The merge conflict:** the markers Git showed you, and what you chose and why.
4. **The second clone:** which folder you cloned into, and your `git log --oneline -5` output after pulling.
5. **Reflection** (about 75 words): the hardest part of the lab and how you solved it.
6. **Help and tools used:** list any websites, classmates or AI tools you used and what for. Using them is allowed; not declaring them is not.
7. **The plagiarism pledge** below, with your name and the date.

> I affirm that all work submitted for this course, including assignments, designs and code, is entirely my own. Any external materials, such as images, videos, templates, libraries, or code snippets, will be properly cited. I understand that plagiarism or unauthorised collaboration constitutes academic misconduct and may lead to the failure of the course and further disciplinary action.

**Deductions:** up to 10 marks for a missing or incomplete README, and up to 10 marks for breaking a rule (for example innerHTML with user input, a global other than `state` and functions, or `var`).

You may be asked to explain any part of your code in a short check during the online tutorial. Your marks may be reduced if you cannot explain work you submitted.
