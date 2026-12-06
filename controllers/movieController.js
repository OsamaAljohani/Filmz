import Movie from '../models/movie.js';
import Review from '../models/review.js';
import Validator from '../utils/Validation.js';

export function listMovies(req, res) {
  let options = {};
  if (req.query.year) {
    options = {where: {year: req.query.year}};
  }
  Movie.findAll(options)
  .then((result) => {
    res.render('movies', {data: result, loggedin: req.session.loggedin, role: req.session.role, lastmovie: req.cookies.lastmovie, lastmovieid: req.cookies.lastmovieid});
  })
  .catch((err) => {
    console.log(err);
  });
}

export function showAddForm(req, res) {
  res.render('addmovie', {data: {}, msg: '', loggedin: req.session.loggedin, role: req.session.role});
}

export function addMovie(req, res) {
  const check = new Validator(req.body.title, req.body.year);
  if (check.msg != '') {
    res.render('addmovie', {data: req.body, msg: check.msg, loggedin: req.session.loggedin, role: req.session.role});
  } else {
    Movie.create(req.body)
    .then((result) => {
      res.redirect('/movies');
    })
    .catch((err) => {
      res.render('addmovie', {data: req.body, msg: err.message, loggedin: req.session.loggedin, role: req.session.role});
    });
  }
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
    res.render('editmovie', {data: result, msg: '', loggedin: req.session.loggedin, role: req.session.role});
  })
  .catch((err) => {
    console.log(err);
  });
}

export function updateMovie(req, res) {
  const check = new Validator(req.body.title, req.body.year);
  if (check.msg != '') {
    req.body.id = req.params.id;
    res.render('editmovie', {data: req.body, msg: check.msg, loggedin: req.session.loggedin, role: req.session.role});
  } else {
    Movie.update(req.body, {where: {id: req.params.id}})
    .then((result) => {
      res.redirect('/movies');
    })
    .catch((err) => {
      req.body.id = req.params.id;
      res.render('editmovie', {data: req.body, msg: err.message, loggedin: req.session.loggedin, role: req.session.role});
    });
  }
}

export function showMovie(req, res) {
  Movie.findOne({where: {id: req.params.id}})
  .then((movie) => {
    if (movie) {
      res.cookie('lastmovie', movie.title, {maxAge: 1000 * 60 * 60});
      res.cookie('lastmovieid', movie.id, {maxAge: 1000 * 60 * 60});
      Review.findAll({where: {movie_id: req.params.id}})
      .then((reviews) => {
        res.render('moviedetails', {data: movie, reviews: reviews, loggedin: req.session.loggedin, role: req.session.role});
      })
      .catch((err) => {
        console.log(err);
      });
    } else {
      res.status(404).render('error', {title: '404 - Movie not found', msg: 'This movie does not exist.', loggedin: req.session.loggedin, role: req.session.role});
    }
  })
  .catch((err) => {
    console.log(err);
  });
}

export function clearLastMovie(req, res) {
  res.clearCookie('lastmovie');
  res.clearCookie('lastmovieid');
  res.redirect('/movies');
}

export function addReview(req, res) {
  Review.create({
    rating: req.body.rating,
    comment: req.body.comment,
    movie_id: req.params.id,
    user_id: req.session.userid
  })
  .then((result) => {
    res.redirect('/movies/' + req.params.id);
  })
  .catch((err) => {
    console.log(err);
    res.redirect('/movies/' + req.params.id);
  });
}

export function showDashboard(req, res) {
  Movie.findAll()
  .then((result) => {
    res.render('dashboard', {data: result, loggedin: req.session.loggedin, role: req.session.role});
  })
  .catch((err) => {
    console.log(err);
  });
}

export function apiMovies(req, res) {
  Movie.findAll()
  .then((result) => {
    res.set('x-app-name', 'Filmz');
    res.json(result);
  })
  .catch((err) => {
    res.status(500).json({error: 'Internal Server Error'});
  });
}

export function apiMovie(req, res) {
  Movie.findOne({where: {id: req.params.id}})
  .then((result) => {
    if (result) {
      res.json(result);
    } else {
      res.status(404).json({error: 'Movie not found'});
    }
  })
  .catch((err) => {
    res.status(500).json({error: 'Internal Server Error'});
  });
}