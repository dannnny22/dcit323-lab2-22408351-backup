// DCIT323 Lab 2: Study Planner
// Part 2: JavaScript Logic

// 1. Create ID Generator
function createIdGenerator(start = 1) {
  let id = start;

  return function () {
    return id++;
  };
}

// 2. Validate Task
function validateTask(input) {
  const errors = [];

  if (!input || typeof input !== "object") {
    return ["Task information is required"];
  }

  // Validate title
  const title = typeof input.title === "string" ? input.title.trim() : "";

  if (title.length < 3 || title.length > 60) {
    errors.push("Title must be 3 to 60 characters");
  }

  // Validate course
  if (
    typeof input.course !== "string" ||
    !/^[A-Z]{4}[0-9]{3}$/.test(input.course)
  ) {
    errors.push("Course must contain 4 capital letters followed by 3 digits");
  }

  // Validate due date
  const due = input.due;

  if (
    typeof due !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(due)
  ) {
    errors.push("Due date must be in YYYY-MM-DD format");
  } else {
    const [year, month, day] = due.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day
    ) {
      errors.push("Due date must be a valid calendar date");
    }
  }

  // Validate priority
  if (!["low", "medium", "high"].includes(input.priority)) {
    errors.push("Priority must be low, medium or high");
  }

  return errors;
}

// 3. Create Task
function createTask(input, nextId) {
  return {
    id: nextId(),
    title: input.title.trim(),
    course: input.course,
    due: input.due,
    priority: input.priority,
    done: false
  };
}

// 4. Add Task
function addTask(tasks, task) {
  return [...tasks, task];
}

// 5. Toggle Task
function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id
      ? { ...task, done: !task.done }
      : task
  );
}

// 6. Delete Task
function deleteTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

// 7. Update Task
function updateTask(tasks, id, changes) {
  return tasks.map((task) =>
    task.id === id
      ? { ...task, ...changes, id: task.id }
      : task
  );
}

// 8. Check Overdue Task
function isOverdue(task, today) {
  return !task.done && task.due < today;
}

// 9. Filter Tasks
function filterTasks(tasks, options = {}) {
  const status = options.status ?? "all";
  const course = options.course ?? "all";
  const query = (options.query ?? "").trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesStatus =
      status === "all" ||
      (status === "pending" && !task.done) ||
      (status === "done" && task.done);

    const matchesCourse =
      course === "all" || task.course === course;

    const matchesQuery =
      task.title.toLowerCase().includes(query);

    return matchesStatus && matchesCourse && matchesQuery;
  });
}

// 10. Sort Tasks
function sortTasks(tasks, by) {
  const priorityOrder = {
    high: 1,
    medium: 2,
    low: 3
  };

  const sortedTasks = [...tasks];

  return sortedTasks.sort((a, b) => {
    let comparison = 0;

    if (by === "due") {
      comparison = a.due.localeCompare(b.due);
    } else if (by === "priority") {
      comparison =
        priorityOrder[a.priority] - priorityOrder[b.priority];
    } else if (by === "title") {
      comparison = a.title.localeCompare(b.title);
    }

    // Tie-break using due date, then title
    if (comparison === 0 && by !== "due") {
      comparison = a.due.localeCompare(b.due);
    }

    if (comparison === 0) {
      comparison = a.title.localeCompare(b.title);
    }

    return comparison;
  });
}

// 11. Get Statistics
function getStats(tasks, today) {
  const result = tasks.reduce(
    (stats, task) => {
      stats.total++;

      if (task.done) {
        stats.done++;
      } else {
        stats.pending++;

        if (task.due < today) {
          stats.overdue++;
        }
      }

      if (!stats.byCourse[task.course]) {
        stats.byCourse[task.course] = 0;
      }

      stats.byCourse[task.course]++;

      return stats;
    },
    {
      total: 0,
      done: 0,
      pending: 0,
      overdue: 0,
      percentDone: 0,
      byCourse: {}
    }
  );

  result.percentDone =
    result.total === 0
      ? 0
      : Math.round((result.done / result.total) * 100);

  return result;
}