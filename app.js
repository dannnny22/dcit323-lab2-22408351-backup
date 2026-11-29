// DCIT323 Lab 2: Study Planner
// Part 3: User Interface

const state = {
  tasks: [],
  filter: {
    status: "all",
    course: "all",
    query: "",
  },
  sortBy: "due",
  today: new Date().toISOString().slice(0, 10),
  nextId: createIdGenerator(),
};

// Display validation errors
function displayErrors(errors) {
  const errorArea = document.getElementById("errors");
  errorArea.replaceChildren();

  errors.forEach((message) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    errorArea.appendChild(paragraph);
  });
}

// Clear the form
function clearForm() {
  const form = document.getElementById("task-form");
  form.reset();
  displayErrors([]);
}

// Render the application
function render() {
  const taskList = document.getElementById("task-list");
  const statsArea = document.getElementById("stats");
  const courseFilter = document.getElementById("filter-course");

  taskList.replaceChildren();
  statsArea.replaceChildren();

  // Get available courses
  const courses = [...new Set(state.tasks.map((task) => task.course))];
  courses.sort();

  if (!courses.includes(state.filter.course)) {
    state.filter.course = "all";
  }

  // Create course filter options
  courseFilter.replaceChildren();

  const allCoursesOption = document.createElement("option");
  allCoursesOption.value = "all";
  allCoursesOption.textContent = "All courses";
  courseFilter.appendChild(allCoursesOption);

  courses.forEach((course) => {
    const option = document.createElement("option");
    option.value = course;
    option.textContent = course;
    courseFilter.appendChild(option);
  });

  courseFilter.value = state.filter.course;

  // Filter and sort tasks
  const filteredTasks = filterTasks(state.tasks, state.filter);
  const sortedTasks = sortTasks(filteredTasks, state.sortBy);

  // Display empty message
  if (sortedTasks.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.classList.add("empty");

    if (state.tasks.length === 0) {
      emptyMessage.textContent =
        "You have no tasks yet. Add your first task!";
    } else {
      emptyMessage.textContent = "No tasks match your filters.";
    }

    taskList.appendChild(emptyMessage);
  }

  // Display tasks
  sortedTasks.forEach((task) => {
    const listItem = document.createElement("li");
    listItem.dataset.id = task.id;

    if (task.done) {
      listItem.classList.add("done");
    }

    if (isOverdue(task, state.today)) {
      listItem.classList.add("overdue");
    }

    const title = document.createElement("h3");
    title.textContent = task.title;
    listItem.appendChild(title);

    const course = document.createElement("p");
    course.textContent = "Course: " + task.course;
    listItem.appendChild(course);

    const dueDate = document.createElement("p");
    dueDate.textContent = "Due date: " + task.due;
    listItem.appendChild(dueDate);

    const priority = document.createElement("p");
    priority.textContent = "Priority: " + task.priority;
    listItem.appendChild(priority);

    // Done button
    const doneButton = document.createElement("button");
    doneButton.type = "button";
    doneButton.dataset.action = "done";
    doneButton.textContent = task.done ? "Mark Pending" : "Done";
    listItem.appendChild(doneButton);

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Delete";
    listItem.appendChild(deleteButton);

    taskList.appendChild(listItem);
  });

  // Display statistics
  const statistics = getStats(state.tasks, state.today);

  const statisticItems = [
    ["total", "Total tasks"],
    ["done", "Completed tasks"],
    ["pending", "Pending tasks"],
    ["overdue", "Overdue tasks"],
    ["percentDone", "Percentage completed"],
  ];

  statisticItems.forEach(([key, label]) => {
    const paragraph = document.createElement("p");
    const value = document.createElement("span");

    value.dataset.stat = key;
    value.textContent = String(statistics[key]);

    paragraph.textContent = label + ": ";
    paragraph.appendChild(value);

    if (key === "percentDone") {
      paragraph.appendChild(document.createTextNode("%"));
    }

    statsArea.appendChild(paragraph);
  });
}

// Add task event listener
document.getElementById("task-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const input = {
    title: document.getElementById("title").value,
    course: document.getElementById("course").value,
    due: document.getElementById("due").value,
    priority: document.getElementById("priority").value,
  };

  const errors = validateTask(input);

  displayErrors(errors);

  if (errors.length > 0) {
    return;
  }

  const newTask = createTask(input, state.nextId);

  state.tasks = addTask(state.tasks, newTask);

  clearForm();
  render();
});

// Done and Delete event listener
document.getElementById("task-list").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button || !event.currentTarget.contains(button)) {
    return;
  }

  const listItem = button.closest("li[data-id]");

  if (!listItem) {
    return;
  }

  const taskId = Number(listItem.dataset.id);
  const action = button.dataset.action;

  if (action === "done") {
    state.tasks = toggleTask(state.tasks, taskId);
  }

  if (action === "delete") {
    state.tasks = deleteTask(state.tasks, taskId);
  }

  displayErrors([]);
  render();
});

// Status filter
document
  .getElementById("filter-status")
  .addEventListener("change", (event) => {
    state.filter.status = event.target.value;
    render();
  });

// Course filter
document
  .getElementById("filter-course")
  .addEventListener("change", (event) => {
    state.filter.course = event.target.value;
    render();
  });

// Search feature
document.getElementById("search").addEventListener("input", (event) => {
  state.filter.query = event.target.value;
  render();
});

// Sorting feature
document.getElementById("sort-by").addEventListener("change", (event) => {
  state.sortBy = event.target.value;
  render();
});

// Keyboard controls
document.getElementById("task-form").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById("task-form").requestSubmit();
  }

  if (event.key === "Escape") {
    event.preventDefault();
    clearForm();
  }
});

// Initial rendering
render();