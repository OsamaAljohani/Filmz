# Filmz

Filmz is a movie database and review website, inspired by IMDb and Letterboxd, built with Node.js, Express, EJS, SQLite and Sequelize using the MVC pattern.

**Course:** IS345 Web Application Development 2

**College:** College of Science and Computer Engineering, Yanbu, Taibah University

**Contents:** [Getting started](#getting-started-first-time) · [Starter users](#starter-users-created-by-seedjs) · [Project structure](#project-structure) · [Requirements checklist](#requirements-checklist)


## Team members

| # | Name | University ID |
|---|------|---------------|
| 1 | Osama Aljohani | 4504222 |
| 2 | Nawaf Allehaiby | 4405846 |
| 3 | Feras Almogthawy | 4403617 |


## Team contribution

The three members built Filmz together, meeting in person and working on one computer, so all Git commits were made from Osama Aljohani's account. Every member can explain the project in the discussion. Nawaf Allehaiby and Feras Almogthawy are added as collaborators and contributors on this repository.


## About the project

Filmz is a movie database where every movie has its own details page with a poster, genre, year and description. Registered users can add movies to the library and write reviews with a rating and a comment, so the information grows from the community, as on IMDb and Letterboxd. An admin keeps the library clean by editing and deleting movies from a dashboard. Visitors can browse and read everything without an account. The site uses a dark theme, a red FILMZ logo and a shared header and footer on every page.


## Features

- Browse all movies, and filter them by year
- Movie details page with the poster, genre, year, description and all reviews
- Register, login and logout using sessions
- Add a new movie (logged-in users)
- Write a review for a movie (logged-in users)
- Edit and delete movies (admin only)
- Admin dashboard with a table of all movies (admin only)
- "Last movie you viewed" shown on the movies page, remembered with a cookie for 1 hour (and can be cleared)
- JSON API for movies (`/api/movies` and `/api/movies/:id`)
- Form validation with an ES6 class (constructor, getter and setter)
- Custom 404 page, 403 page and error page
- Starter data: 2 users and 11 movies (13 records) created by `seed.js`

## Roles and permissions

| Role | Can do |
|------|--------|
| **Visitor** (not logged in) | Browse and filter movies, open the details page and read reviews, use the JSON API, register, log in |
| **User** | Everything a visitor can, plus add movies and write reviews, and log out |
| **Admin** | Everything a user can, plus edit movies, delete movies and open the admin dashboard (`/admin`) |

A regular user who types an admin address (for example `/admin`) is stopped by the `checkAdmin` middleware, which shows a 403 page. The protection is on the routes, not only on the buttons.

## Packages

| Package | Type | What it is used for |
|---------|------|---------------------|
| `express` | dependency | The web framework: routes, middleware, request and response |
| `ejs` | dependency | The template engine that renders the pages in `views/` |
| `sequelize` | dependency | The ORM: models, associations and queries |
| `sqlite3` | dependency | The SQLite driver that Sequelize needs |
| `express-session` | dependency | Sessions: keeps the user logged in (`req.session`) |
| `cookie-parser` | dependency | Reads cookies into `req.cookies` |
| `nodemon` | devDependency | Restarts the server automatically while developing (`npm run dev`) |


## Getting started (first time)

Follow these steps in order. They are written for a beginner.

1. Go to https://github.com/OsamaAljohani/Filmz, click **Code**, then **Download ZIP**.
2. Right-click the ZIP file and choose **Extract All**.
3. Install **Node.js (LTS)** from https://nodejs.org. Keep the default options.
4. Open Visual Studio Code. Choose **File > Open Folder** and select the folder that contains `package.json`.
5. Choose **Terminal > New Terminal**. Make sure it is **Command Prompt** (cmd).
6. Install the packages:

   ```
   npm install
   ```

7. Create the database. **Run this ONLY ONCE:**

   ```
   node seed.js
   ```

8. Start the server:

   ```
   npm start
   ```

9. Open http://localhost:3000/movies in your browser.

To stop the server, press **Ctrl + C** in the terminal. While developing, you can use `npm run dev` instead of `npm start`. It restarts the server when you save a file.


## Starter users (created by `seed.js`)

| Email | Password | Role | What this account can do |
|-------|----------|------|--------------------------|
| `test@filmz.com` | `1234` | user | Add movies and write reviews |
| `admin@filmz.com` | `1234` | admin | Everything a user can do, plus edit, delete and open `/admin` |

You can also create your own account at `/register`. New accounts always get the role `user`.


## Pages

After `npm start`, open these addresses at `http://localhost:3000`:

- `/movies`: all movies (filter with `/movies?year=2008`)
- `/movies/:id`: movie details and reviews
- `/register` and `/login`: create an account, log in
- `/logout`: log out
- `/addmovie`: add a movie (logged-in users)
- `/updatemovie/:id` and `/deletemovie/:id`: edit and delete a movie (admin)
- `/admin`: admin dashboard (admin)
- `/api/movies` and `/api/movies/:id`: the movies as JSON
- `/clearlast`: clears the "Last movie you viewed" cookie
- `/`: plain text "Hello Filmz!"


## Troubleshooting

| Problem | Why it happens | What to do |
|---------|----------------|------------|
| `'node' is not recognized` or `'npm' is not recognized` | Node.js is not installed, or the terminal was opened before installing it | Install Node.js (LTS), then close and reopen the terminal |
| `Cannot find package 'express'` (or another package) | `npm install` was not run, or the terminal is in the wrong folder | Check that the terminal is in the folder that contains package.json, then run `npm install` |
| Port 3000 is already in use (`EADDRINUSE`) | Another copy of the server is still running | Press **Ctrl + C** in the other terminal that runs the server, then run `npm start` again |
| The movies page is empty and nobody can log in | `node seed.js` was not run | Stop the server (**Ctrl + C**), run `node seed.js` once, then `npm start` |
| `node seed.js` crashes with `SequelizeUniqueConstraintError` ("email must be unique"), and some movies may be added again | `seed.js` was run more than once | Stop the server, delete the file `filmz.db` in the project folder, run `node seed.js` once, then `npm start` |
| Warnings during `npm install` (deprecated packages, `install-scripts` for `sqlite3`, or "vulnerabilities") | Normal messages from npm | Ignore them if the install ends with "added ... packages" and no `npm error`. Do not run `npm audit fix --force`. If you see `npm error` about `sqlite3`, install the Node.js LTS version, delete the `node_modules` folder and run `npm install` again |


## Project structure

```
filmz
├── main.js
├── seed.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
├── filmz.db
├── config
│   └── database.js
├── models
│   ├── movie.js
│   ├── user.js
│   └── review.js
├── controllers
│   ├── movieController.js
│   └── userController.js
├── routes
│   ├── movieRoutes.js
│   ├── authRoutes.js
│   └── apiRoutes.js
├── middleware
│   ├── logger.js
│   ├── auth.js
│   └── errorHandler.js
├── utils
│   └── Validation.js
└── views
    ├── header.ejs
    ├── footer.ejs
    ├── movies.ejs
    ├── moviedetails.ejs
    ├── addmovie.ejs
    ├── editmovie.ejs
    ├── login.ejs
    ├── register.ejs
    ├── dashboard.ejs
    └── error.ejs
```

`filmz.db` is created by `node seed.js` and is not on GitHub. The server is started with `npm start`, which runs **`main.js`** (the entry file).


## Requirements checklist

For each requirement of the project, this table shows the file and the line number where it appears. Line numbers refer to the files as submitted.

| Lecture | Requirement | File and line(s) |
|---------|-------------|------------------|
| 03–04 JavaScript | Every file uses `import` / `export` | `main.js` 1–9; `routes/movieRoutes.js` 1–3 and 17; `controllers/movieController.js` 1–3 and `export function` lines; `seed.js` 1–4 |
| 03–04 | Class with a constructor and getter/setter | `utils/Validation.js`: class 1, constructor 2–6, getters 8–10 and 20–22, setters 12–18 and 24–30 (used in `controllers/movieController.js` 24 and 59) |
| 03–04 | Arrow functions | `middleware/logger.js` 1; `middleware/auth.js` 1 and 9; `middleware/errorHandler.js` 1 and 5; `main.js` 33 |
| 05 Node.js and npm | `"type": "module"` | `package.json` 6 |
| 05 | Scripts `start` and `dev` (with nodemon) | `package.json` 8 and 9 |
| 05 | Runs with `npm install` then `npm start` | See Getting started. `node seed.js` (once) adds the starter data |
| 06 Routing | 12+ routes, GET and POST (we have **18**) | `routes/movieRoutes.js` 6–15; `routes/authRoutes.js` 5–9; `routes/apiRoutes.js` 5–6; `main.js` 33 |
| 06 | Two or more routes with route parameters | `routes/movieRoutes.js` 9–13 (`/deletemovie/:id`, `/updatemovie/:id`, `/movies/:id`, `/movies/:id/review`); `routes/apiRoutes.js` 6 |
| 06 | Routes split into files with `express.Router()` | `routes/movieRoutes.js` 4; `routes/authRoutes.js` 3; `routes/apiRoutes.js` 3; mounted in `main.js` 29–31 |
| 07 MVC | Folders `models/`, `views/`, `controllers/`, `routes/` | Project root (see Project structure) |
| 07 | A route never accesses the database; it calls a controller | `routes/movieRoutes.js` 3 and 6–15; `routes/authRoutes.js` 2 and 5–9; `routes/apiRoutes.js` 2 and 5–6. The controllers use the models: `controllers/movieController.js` 1–2 |
| 08 req and res | `req.params` | `controllers/movieController.js` 39, 49, 64, 76, 81, 107 |
| 08 | `req.body` (HTML forms) | `controllers/movieController.js` 24, 28, 59, 64, 105–106 |
| 08 | `req.query` (filter page) | `controllers/movieController.js` 7–8; form in `views/movies.ejs` 9–13 |
| 08 | `res.render`, `res.redirect`, `res.status` | `controllers/movieController.js` 12 (render), 30 (redirect), 89 (status); `middleware/auth.js` 13 |
| 08 | API route that returns JSON with `res.json` | `controllers/movieController.js` 133 and 144; routes in `routes/apiRoutes.js` 5–6 |
| 08 | One response header with `res.set` | `controllers/movieController.js` 132 |
| 08 EJS | 6+ views | 8 pages and 2 partials in `views/` (10 `.ejs` files) |
| 08 | `<%= %>` to output values | `views/movies.ejs` 21–24; `views/moviedetails.ejs` 3, 7–9 |
| 08 | `<% %>` for loops and conditions | Loops: `views/movies.ejs` 16; `views/moviedetails.ejs` 15. Conditions: `views/movies.ejs` 5, 18, 25; `views/moviedetails.ejs` 4, 12, 22 |
| 08 | "Logout" shown only to logged-in users | `views/header.ejs` 34–43 (Logout at 39) |
| 08 | Shared header and footer with `include` | `views/movies.ejs` 1 and 32; `views/moviedetails.ejs` 1 and 46 |
| 09 Middleware | (1) Built-in | `main.js` 15–16 (`express.json()`, `express.urlencoded()`) |
| 09 | (2) Application-level logger (method, path, time) | `middleware/logger.js` 1–4; used in `main.js` 14 |
| 09 | (3) Router-level `checkLogin` and `checkAdmin` | `middleware/auth.js` 1–7 and 9–15; used in `routes/movieRoutes.js` 7–11, 13, 14 |
| 09 | (4) Third-party `cookie-parser` and `express-session` | `main.js` 17 and 18–28 |
| 09 | (5) Error-handling with an error page and a 404 page | `middleware/errorHandler.js` 1–3 (`notFound`) and 5–8 (`errorHandler`); `views/error.ejs`; used in `main.js` 37–38 |
| 09 | `next()` used correctly | `middleware/logger.js` 3; `middleware/auth.js` 5 and 11. `notFound` and `errorHandler` end the response with an error page, so they do not need `next()` |
| 10 Database | 3+ models with `connection.define`, including User | `models/movie.js` 28; `models/user.js` 33; `models/review.js` 27 |
| 10 | Association with `belongsTo` and a `foreignKey` | `models/review.js` 29 and 30 |
| 10 | CRUD: `create`, `findAll`, `findOne`, `update`, `destroy` with `where` | `create`: `controllers/movieController.js` 28; `findAll`: 10; `findOne`: 49; `update`: 64; `destroy`: 39 |
| 10 | Errors handled with `.catch` | `controllers/movieController.js` 14, 32, 43, 53, 68 and others; `controllers/userController.js` 25, 50, 55 |
| 10 | Seed data of at least 10 records | `seed.js` 10–11 (2 users) and 13–23 (11 movies) = 13 records |
| 11 Sessions and cookies | Registration | `controllers/userController.js` 34–58 |
| 11 | Login stores values in `req.session` | `controllers/userController.js` 16 (`loggedin`), 17 (`username`), 18 (`userid`), 19 (`role`) |
| 11 | Logout with `req.session.destroy()` | `controllers/userController.js` 8 |
| 11 | Session settings: `secret`, `resave: false`, `saveUninitialized: false`, `cookie.maxAge`, `httpOnly` | `main.js` 19, 21, 22, 25, 26 |
| 11 | Separate cookie set with `res.cookie` and `maxAge` | `controllers/movieController.js` 79–80 |
| 11 | Cookie read with `req.cookies`, changes something visible | `controllers/movieController.js` 12; shown in `views/movies.ejs` 5–7 ("Last movie you viewed") |
| 11 | Cookie cleared with `res.clearCookie` | `controllers/movieController.js` 98–99 |


## Conclusion

Filmz is a complete back-end web application built with the topics of IS345: Node.js and npm, Express routing, middleware, the MVC pattern, EJS views, an SQLite database used through Sequelize, and sessions and cookies. Visitors can browse and read, users can add movies and write reviews, and the admin can edit and delete movies from a dashboard. The requirements checklist above shows where each requirement of the project is in the code.
