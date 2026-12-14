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
