// The text of the To-Do List's built-in guide (the Guide button) and of ToDo-List-Guide.pdf.
// After changing it, run `node tools/guide-pdf.mjs` and commit the new PDF.
export default {
  app: 'Theatre To-Do List',
  title: 'Theatre To-Do List: setup and how to use it',
  lead: 'The department\'s shared task board. Everyone sees the same list, stored in the department\'s Google Sheet: editors post tasks, the crew marks them in progress and checks them off with their initials, and anyone can print the list.',
  pdf: 'ToDo-List-Guide.pdf',
  storageKey: 'todo.guideSeen',
  accent: '#e8a020',
  onAccent: '#16181c',
  footer: 'Theatre To-Do List: https://sparky-csc.github.io/tasks/ · Open the guide in the app with the **Guide** button at the top.',
  sections: [
    {
      key: 'setup',
      tab: 'Get started',
      title: 'Get started',
      lead: 'Do this once on each phone or computer you use.',
      steps: [
        ['Open the To-Do List', 'Go to `sparky-csc.github.io/tasks` in Chrome, Edge or Safari. To keep it on your phone, tap **Install** on the "Add to home screen" bar, or use **Add to Home Screen** in the browser\'s share menu.'],
        ['Sign in with Google', 'Use your **@culver.edu** account. Leave **Remember me on this device** ticked on your own phone; untick it on a shared computer.'],
        ['New to the board? Ask to join', 'If you aren\'t on the team yet, signing in takes you to a short request form. Fill in your name and send it. The page updates by itself once an admin approves you.'],
        ['What you can do depends on your role', '**User**: see and complete tasks. **Editor**: also create and edit tasks. **Admin**: everything, including people. **Guest**: view only.'],
        ['Make it yours', 'Tap the mask to pick your avatar, **Light**/**Dark** to switch colours, and the timer next to **Sign out** to sign out by itself after a while with no activity (good on shared computers).'],
      ],
    },
    {
      key: 'work',
      tab: 'Doing tasks',
      title: 'Doing tasks',
      steps: [
        ['Find your work', 'The numbers at the top (Total, Completed, In progress, Pending) open a list of those tasks. Use **Search**, or **Filter** by priority, category, who made it, who it\'s assigned to, or due date. **Show completed** brings finished ones back.'],
        ['Show more or less', 'Tasks start folded to one line. Tap the **▾** arrow (or the title) on a task to open it and see its details and buttons; tap again to fold it. **Expand all** in the toolbar opens every task, and **Collapse all** folds them again. Your choice is remembered on that device.'],
        ['Say you\'re on it', 'Tap **Working on it** on a task. It shows **In progress** so nobody doubles up.'],
        ['Check it off', 'Type your **initials** in the box on the right of the task, then tick its checkbox. Your initials and the date are saved with it, and anyone who asked to be emailed is told.'],
        ['Talk about it', '**Comments** opens the thread: type and tap **Send**. **Details** shows the task in full with its activity log: who worked on it and when.'],
        ['Reminders', 'While a task assigned to you is in progress and the app is open, a reminder pops up at the task\'s interval. Tap **Done** if it\'s finished or **Still on it** to keep going.'],
        ['See the latest', 'Tap **Refresh** to load changes made by others.'],
      ],
    },
    {
      key: 'create',
      tab: 'Creating tasks',
      title: 'Creating and managing tasks (editors and admins)',
      steps: [
        ['Make a task', 'Tap **New** (or **+** at the bottom on a phone). A **title** and **priority** are required; add a description, category, due date and time if they help.'],
        ['Assign it', 'In **Assign to**, type a name or pick one from the list. The **reminder interval** (minutes) sets how often that person is reminded while it\'s in progress; **0** turns reminders off.'],
        ['Get told when it\'s done', 'Tick **Send email when task is completed** and add email addresses (press Enter after each).'],
        ['Attach files', 'Drawings, photos or cut lists, up to 5 MB each.'],
        ['Put tasks first (admins)', 'Open a task and tap **Do first** to move it into the **Do this first** section at the top of everyone\'s list. Use the **▲ ▼** arrows beside it to set the order, and **Not first** to send it back to the regular list.'],
        ['Duplicate a task (admins)', 'Open a task and tap **Duplicate**. The new-task form opens with the same details and "(copy)" after the title. Change what you need and save it. Comments and completion aren\'t copied.'],
        ['Change or remove', '**Edit** on a task changes it. Admins can **Delete** one, or tap **Select** to clear several at once (the rows are cleared in the sheet, not removed).'],
      ],
    },
    {
      key: 'print',
      tab: 'Printing',
      title: 'Printing',
      steps: [
        ['Print the list', 'Tap **Print** in the toolbar. Choose **Currently filtered tasks** or **All pending tasks**.'],
        ['Regular printer', 'Uses the browser\'s print dialog. Pick the paper: Letter, Legal, A4, photo sizes, 80 or 58 mm receipt rolls, or a custom size.'],
        ['Tap or scan to print', 'Sends the list to a printer bridge on the network. Enter its **Bridge URL** once, or **Scan QR** / **Tap NFC** on the code taped to the printer. **Show QR/NFC** makes that code for the crew.'],
        ['One task', '**Print** on a task prints just that one as a receipt.'],
        ['Shop kiosk tablet', 'The TaskKiosk tablet opens this list in kiosk mode and prints to its 80 mm printer automatically. Anyone can mark tasks in progress and check them off there with their initials, without signing in.'],
      ],
    },
    {
      key: 'admin',
      tab: 'Admins',
      title: 'Managing people (admins)',
      steps: [
        ['Open Users', 'Tap **Users** at the top. A number on it means people are waiting to join.'],
        ['Approve requests', 'Under **Requests to join**, approve or deny each one. Approving adds them and shares the Google Sheet with them automatically.'],
        ['Let people request', '**Show QR** puts up a code new crew can scan to sign in and ask to join.'],
        ['Add people yourself', 'Type an email, name, year and class, pick a **role**, then **Add**. To add a whole list, upload or paste it under **Import a user list** (columns: Email, Name, Role).'],
        ['Change a role', 'Pick a new role for someone in the users table.'],
      ],
    },
  ],
};
