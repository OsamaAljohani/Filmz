import express from 'express';
import session from 'express-session';
import connection from './models/db.js';
import Movie from './models/movie.js';
import { showLogin, login } from './controllers/userController.js';
import { listMovies, showAddForm, addMovie, deleteMovie, showEditForm, updateMovie } from './controllers/movieController.js';
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({extended: true}));

app.use(session({
  secret: 'Secret1',
  name: 'mysession',
  resave: false,
  saveUninitialized: false,
  cookie: {
    //30 mins
    maxAge: 1000 * 60 * 30
  }
}));

const checklogin = (req, res, next) => {
  if (req.session.loggedin == null) {
    res.redirect('/login');
  } else {
    next();
  }
}

app.get('/', (req, res) => {
  res.send('Hello Filmz!');
});

app.get('/movies', listMovies);
app.get('/addmovie', checklogin, showAddForm);
app.post('/addmovie', checklogin, addMovie);
app.get('/deletemovie/:id', checklogin, deleteMovie);
app.get('/updatemovie/:id', checklogin, showEditForm);
app.post('/updatemovie/:id', checklogin, updateMovie);
app.get('/login', showLogin);
app.post('/login', login);

app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/movies');
});

connection.sync()
.then(() => {
console.log('Database ready');
})
.catch((err) => {
console.log(err);
});
app.listen(3000, () => {
  console.log('Server listening on port 3000');
});