// DCIT323 Lab 2: Study Planner — logic.js (Part 2)
//
// Pure functions only. Nothing in this file may touch the page (no document),
// call console.log in your final version, or read the clock (no Date.now() or
// new Date() with no arguments): today's date is always passed in.
// Never change an input: always return a new array or a new object.
// Do not change the function names or their parameters.
//
// A task looks like this:
// { id: 1, title: "Read chapter 3", course: "DCIT323", due: "2026-11-20", priority: "high", done: false }

// Returns a function. Each call of the returned function gives the next number,
// beginning at `start` (default 1). Uses a closure: two generators never share a count.
// Example: const nextId = createIdGenerator(); nextId(); // 1   nextId(); // 2
function createIdGenerator(start = 1) {
  // TODO
}

// Returns an array of error messages: an empty array when `input` is valid.
// One clear message per problem, e.g. "Title must be 3 to 60 characters".
// Checks title (3 to 60 characters after trimming), course (4 capital letters then
// 3 digits, e.g. "DCIT323"), due (YYYY-MM-DD) and priority ("low", "medium" or "high").
// Does not check id or done. Only the number of messages is marked, not their wording.
function validateTask(input) {
  // TODO
}

// Returns a new task object made from `input` ({ title, course, due, priority }).
// `nextId` is a function from createIdGenerator: call it to get the id.
// Trims the title and sets done to false. Does not validate: the caller validates first.
function createTask(input, nextId) {
  // TODO
}

// Returns a new array with `task` at the end. The original array is unchanged.
function addTask(tasks, task) {
  // TODO
}

// Returns a new array in which the task with this id has `done` flipped, as a new object.
// All other tasks are unchanged. An unknown id returns an equal copy.
function toggleTask(tasks, id) {
  // TODO
}

// Returns a new array without the task with this id.
function deleteTask(tasks, id) {
  // TODO
}

// Returns a new array in which `changes` are merged into the task with this id.
// The id can never be changed, even if `changes` contains one.
function updateTask(tasks, id, changes) {
  // TODO
}

// Returns true only if the task is not done and its due date is before `today`
// ("YYYY-MM-DD"). Dates in this format can be compared as strings.
function isOverdue(task, today) {
  // TODO
}

// Returns a new array of the tasks that match all three options:
//   status: "all", "pending" or "done"
//   course: a course code, or "all"
//   query:  text that must appear anywhere in the title, ignoring case and surrounding spaces
function filterTasks(tasks, options) {
  // TODO
}

// Returns a new sorted array. `by` is "due", "priority" or "title".
// Priority puts high before medium before low. Ties are broken by due date, then by title.
// The original array keeps its order (remember that sort changes the array it is called on).
function sortTasks(tasks, by) {
  // TODO
}

// Returns { total, done, pending, overdue, percentDone, byCourse }.
// percentDone is a whole number (use Math.round), and 0 when there are no tasks.
// byCourse counts tasks per course, e.g. { DCIT323: 3, DCIT301: 1 }.
// Must use reduce at least once.
function getStats(tasks, today) {
  // TODO
}
