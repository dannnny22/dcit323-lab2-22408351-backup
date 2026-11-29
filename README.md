# DCIT323 Lab 2: Study Planner

The full instructions are in [instructions.md](instructions.md).

## Student

- Name: Daniel Ofori Boateng
- Student ID: 22408351

## What works

The Study Planner application allows users to:

- Add study tasks with a title, course, due date and priority.
- Validate task information before adding tasks.
- Display tasks with their details.
- Mark tasks as done or pending.
- Delete tasks.
- Filter tasks by status and course.
- Search for tasks by title.
- Sort tasks by due date, priority or title.
- Display statistics showing total tasks, completed tasks, pending tasks, overdue tasks and completion percentage.
- Clear the form using the Escape key.
- Submit the form using the Enter key.

The application was tested using Live Server in the browser.

The required logic and user interface have been implemented. The optional challenge features have not been completed.

## The merge conflict

Git displayed the following conflict markers when I merged the `title` branch into `main`:

```text
<<<<<<< HEAD
    <h1>Study Planner - Main Version</h1>
=======
    <h1>Study Planner - Title Branch Version</h1>
>>>>>>> title
```

The `HEAD` section represented the version from my main branch, while the other section represented the version from the title branch. Both branches had changed the same heading, so Git could not merge them automatically. I resolved the conflict by choosing a new heading: `Study Planner - Study Smarter`. I removed all conflict markers, saved the file and committed the resolution.

## The second clone

My second clone was created in the following folder:

`C:\Users\USER\Desktop\destination\dcit323-lab2-second-clone`

I created `second-clone-note.txt`, committed it using the required commit message and pushed it to GitHub. I then returned to my original clone and used `git pull origin main` to receive the changes.

The output of `git log --oneline -5` from my original folder after pulling was:

```text
035fbdf Add note from second clone
c3169f4 Resolve title heading merge conflict
6b0602d Update study planner heading on title branch
510c875 Update study planner heading on main
e1fe30b Merge UI branch
```

## Process journal

- Page 1, my plan: [Add the link to your Page 1 photo here.]
- Page 2, my hand trace (last digit of my student ID, d = 1):
  - Screenshot of my code's result: [Add the screenshot here.]
  - Did it match my trace? [Complete after comparing your results.]
- Page 3, my Git graph:
  - Screenshot of `git log --graph --oneline --all`: [Add the screenshot here.]

## Reflection

The hardest part of this lab was understanding Git branches and resolving a merge conflict. At first, I was not sure why Git could not combine two different changes to the same heading. I learned that Git uses conflict markers to show the differences between the branches. I resolved the conflict by editing the file, removing the markers and committing the result. I also learned how to clone a repository, push changes and pull updates.

## Help and tools used

- Visual Studio Code: Writing and editing HTML and JavaScript files.
- Git and GitHub: Version control, branching, merging and collaboration.
- Live Server: Running and testing the application in a browser.
- Prettier: Code formatting.
- ChatGPT (OpenAI): Used for explanations, debugging guidance, code review and assistance with understanding Git commands and assignment requirements.

## Plagiarism pledge

> I affirm that all work submitted for this course, including assignments, designs and code, is entirely my own. Any external materials, such as images, videos, templates, libraries, or code snippets, will be properly cited. I understand that plagiarism or unauthorised collaboration constitutes academic misconduct and may lead to the failure of the course and further disciplinary action.

Name: Daniel Ofori Boateng

Date: 29 November 2026