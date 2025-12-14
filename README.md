# Sticky Notes App

A simple sticky notes application where you can create, move, resize, and organize notes on your screen.

## What it does

- **Create notes** with custom sizes, positions, and colors
- **Drag notes** around the screen
- **Resize notes** by dragging the bottom-right corner
- **Edit text** by double-clicking on a note
- **Delete notes** by dragging them to the trash zone at the bottom
- **Bring notes to front/back** using the right-click menu

## How to run

```bash
npm install
```

```bash
npm run dev
```

**http://localhost:5173**

## Tech stack

- React 19 with TypeScript
- TailwindCSS
- React Query
- Zod + React Hook Form
- Vite

## Browser support

Works on the latest versions of Chrome, Firefox, and Edge. Designed for desktop

## Notes

The app uses a mocked REST API with local storage, so everything is stored in your browser. If you clear your browser data, the notes will disappear.
