# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Adding Tailwind CSS (optional)

This project doesn't include Tailwind out of the box. To add Tailwind CSS, run the following commands in your project folder and follow Tailwind's setup guide for Vite:

1. Install Tailwind and peer deps:

```powershell
npm install -D tailwindcss postcss autoprefixer; npx tailwindcss init -p
```

2. Configure `tailwind.config.cjs` (or `.js`) to include your `src` files:

```js
module.exports = {
	content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
	theme: { extend: {} },
	plugins: [],
}
```

3. Add the Tailwind directives to `src/index.css` near the top:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

4. Start the dev server:

```powershell
npm run dev
```

After this, the classes used in `src/App.jsx` (e.g. `bg-indigo-600`, `rounded`, `shadow-md`) will be available.
