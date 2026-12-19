# LifeOS — Your Personal Life Dashboard

LifeOS is a lightweight, responsive personal dashboard for organizing everyday life. It brings tasks, daily habits, expense tracking, and quick notes into one calm interface.

**No account or backend required.** Your information is stored in your browser using `localStorage`.

## Features

- **Overview:** At-a-glance stats, today's tasks, habit progress, and your personal note.
- **Tasks:** Add, complete, search, and delete tasks.
- **Habits:** Create habits and check them off each day.
- **Expenses:** Record expenses by category and see your total spending.
- **Notes:** Write a quick note that autosaves as you type.
- **Responsive UI:** Works on desktop, tablet, and mobile.
- **Theme toggle:** Switch between dark and light themes.

## Tech stack

- React 18
- Vite
- CSS
- Lucide icons
- Browser `localStorage`

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
# 1. Clone the repository
git clone https://github.com/YOUR-USERNAME/lifeos.git

# 2. Enter the project directory
cd lifeos

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production-ready site is generated in the `dist/` directory.

## Data and privacy

LifeOS stores its data in the browser on the device where it is used. It does not currently sync between devices or provide cloud backups. Clearing browser site data may remove saved LifeOS data. Do not use it as the only copy of important information.

## Current limitations

- Habit checkmarks are not yet reset automatically each day.
- Expense tracking is a simple running total, not a full budgeting or banking system.
- Data is local to one browser and device.

## Contributing

Contributions are welcome. For substantial changes, open an issue first to discuss the proposal. Please keep pull requests focused and include clear steps to test your change.

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE).
