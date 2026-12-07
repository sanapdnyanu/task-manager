# Task Manager – Day 1 Setup

A beginner-friendly Ionic + Angular + TypeScript starter app created for Day 1 of the App Development training.

## What this project demonstrates

- Ionic Angular project structure
- Angular standalone component, HTML template and SCSS styling
- Angular service and dependency injection
- TypeScript interface and typed task data
- A small interactive task list (add a task and mark it complete)
- Tool-version documentation

## Requirements

This starter is pinned to the following tool versions:

| Tool | Version |
|---|---:|
| Node.js | 18.20.8 |
| npm | 10.8.2 |
| Angular | 18.2.13 |
| Ionic Angular | 8.7.6 |
| TypeScript | 5.5.4 |

Node.js 18.19.1 or later in the Node 18 line is required by Angular 18.2. Use the listed Node/npm versions for the environment this project was prepared for.

## Install and run

Open Terminal in this project folder and run:

```bash
npm install
npm start
```

Open the local URL printed by Angular CLI, normally:

`http://localhost:4200`

To create a production build:

```bash
npm run build
```

## Check installed tool versions

Run:

```bash
node --version
npm --version
npx ng version
npx tsc --version
npm list @ionic/angular
```

The expected project package versions are listed in `VERSION_NOTES.md` and pinned in `package.json`.

## Project structure

```text
task-manager-day-1-setup/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── task.model.ts
│   │   ├── services/
│   │   │   └── task.service.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   └── app.component.ts
│   ├── theme/
│   │   └── variables.scss
│   ├── index.html
│   ├── main.ts
│   └── global.scss
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── VERSION_NOTES.md
└── README.md
```

## How the code is organized

- `app.component.ts`: component logic and typed UI state.
- `app.component.html`: the screen template built with Ionic UI components.
- `app.component.scss`: styles for the component.
- `models/task.model.ts`: the `Task` TypeScript interface.
- `services/task.service.ts`: sample task data and task operations, provided through Angular dependency injection.
- `main.ts`: bootstraps the standalone Angular application and Ionic.

## Day 1 learning outcomes

After running the project, explore the component, template, service and model files. Add a sample task, mark it complete, and review the version commands above.

## GitHub submission

Create a GitHub repository named `task-manager-day-1-setup`. From this folder:

```bash
git init
git add .
git commit -m "Complete Day 1 Ionic Angular TypeScript setup"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/task-manager-day-1-setup.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Do not include `node_modules` in the repository.
