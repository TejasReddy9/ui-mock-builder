# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Below is the readme of current project

### UI Mock Builder

#### Functional requirements

1. I need a toolbox that contains various UI components (e.g., buttons, text fields, images).
1. I need a canvas area where I can drag and drop UI components from the toolbox.
1. I need to be able to save my mock designs and load them later.
1. I need an option to export the mock design as a project of itself from where I can continue working on it later.
1. I need an undo and redo functionality to revert or reapply changes made on the canvas.
1. It should support multiple pages or screens within a single project.
1. I want the properties section where it shows properties of each component being added, example name of the component.
1. I want an option to freeze the canvas and export, so that I can open later from any other machine as a shareable

#### Non-functional requirements

1. The application should have a user-friendly interface that is easy to navigate.
1. The application should be responsive and work well on different screen sizes.
1. The application should perform well, with minimal lag when dragging and dropping components.
1. The application should be secure, ensuring that user data is protected when saving and loading designs.
1. The application should be compatible with major web browsers (e.g., Chrome, Firefox, Safari).
