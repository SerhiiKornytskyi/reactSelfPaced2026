# React Fundamentals Course hometask

This project was bootstrapped with [Vite](https://vite.dev) and uses React 19, Redux Toolkit, and React Router.

**Please follow instructions to hometask given in the [React Fundamentals Book](https://ebook.learn.epam.com/react-fundamentals)**

## Tech Stack

- **React 19** with TypeScript
- **Vite** — build tool and dev server
- **Redux Toolkit** + **React Redux** — state management
- **React Router v7** — routing
- **Jest** + **Testing Library** — unit and integration tests
- **ESLint** — linting

## Available Scripts

### `npm run dev` / `npm run start`

Runs the app in development mode.  
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

The page reloads on edits. Lint errors appear in the console.

### `npm run build`

Builds the app for production to the `dist` folder.  
Bundles React in production mode and optimizes the build for best performance.

### `npm run lint`

Runs ESLint across all `.js`, `.jsx`, `.ts`, and `.tsx` files in `src`.

### `npm run eslint:fix`

Runs ESLint with `--max-warnings=0` — fails on any warning. Used pre-publish.

---

## Testing

### `npm run test`

Runs all tests once (no watch) using the `jest-junit` reporter for Autocode grading.

### `npm run test:local <path>`

Launches Jest in watch mode for a specific file.

```bash
npm run test:local src/__tests__/module-4/Button.test.js
```

### Module-specific watchers

| Script                  | Tests                    |
| ----------------------- | ------------------------ |
| `npm run test:local:m1` | `src/__tests__/module-1` |
| `npm run test:local:m2` | `src/__tests__/module-2` |
| `npm run test:local:m3` | `src/__tests__/module-3` |
| `npm run test:local:m4` | `src/__tests__/module-4` |
