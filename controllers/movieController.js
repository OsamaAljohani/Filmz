import Movie from '../models/movie.js';

export function listMovies(req, res) {
  Movie.findAll()
  .then((result) => {
    res.render('movies', {data: result, loggedin: req.session.loggedin});
  })
  .catch((err) => {
    console.log(err);
  });
}

export function showAddForm(req, res) {
  res.render('addmovie', {data: {}, msg: '', loggedin: req.session.loggedin});
}

export function addMovie(req, res) {
  Movie.create(req.body)
  .then((result) => {
    res.redirect('/movies');
  })
  .catch((err) => {
    res.render('addmovie', {data: req.body, msg: err.message, loggedin: req.session.loggedin});
  });
}

export function deleteMovie(req, res) {
  Movie.destroy({where: {id: req.params.id}})
  .then((result) => {
    res.redirect('/movies');
  })
  .catch((err) => {
    console.log(err);
  });
}

export function showEditForm(req, res) {
  Movie.findOne({where: {id: req.params.id}})
  .then((result) => {
    res.render('editmovie', {data: result, msg: '', loggedin: req.session.loggedin});
  })
  .catch((err) => {
    console.log(err);
  });
}

export function updateMovie(req, res) {
  Movie.update(req.body, {where: {id: req.params.id}})
  .then((result) => {
    res.redirect('/movies');
  })
  .catch((err) => {
    req.body.id = req.params.id;
    res.render('editmovie', {data: req.body, msg: err.message, loggedin: req.session.loggedin});
  });
}