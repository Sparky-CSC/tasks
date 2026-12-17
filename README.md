# Theatre-To-Do-List
To Do List

Open it at **https://sparky-csc.github.io/tasks/**.

## Built-in guide

The **Guide** button at the top (and "New here? Read the guide" on the sign-in screen) opens step-by-step help:
getting started, doing tasks, creating tasks, printing, and managing people. It opens by itself the first time
someone visits in a browser (not on kiosk tablets). **Download (PDF)** saves the same text as
[ToDo-List-Guide.pdf](ToDo-List-Guide.pdf).

The text is in `guide-data.js`, shown by `shop-guide.js`. After editing it, run `node tools/guide-pdf.mjs`
(needs Playwright) and commit the new PDF. `node tools/guide-pdf.mjs --check` says whether the PDF is up to date.

## What it does

- Tasks start folded to one line: tap the arrow or title to open one, or **Expand all** / **Collapse all**.
- After sign-in the list opens on **Mine** (tasks assigned to you). Tap a name to see that person's tasks, or tick **Group by person** under Filter.
- Tasks sort by due date, then priority. **Assign to** is a dropdown of people, and a task can have several (stored as "Sam, Alex").
- Editors can schedule a task with **Show on the list from**: it stays hidden from the crew until that date and time.
- Admins can put tasks in a **Do this first** section, move tasks up or down with the arrows, and **Duplicate** a task.
- Admins manage people under **Users**: approving shares the Google Sheet, **Remove** unshares it, and the total is shown by role.

## Sheet columns

Tasks live on the `Untitled` tab: A Task, B Description, C Priority, D Due date, E Due time, F Assigned to,
G Completed, H Completed by, I Date completed, J Notify, K Notification emails, L Category, M Comments,
N Reminder interval, O Status, P Workers, Q Order ("Do this first" place), R Place (place in "Everything else"), S ShowAt (hidden until this local date and time).

