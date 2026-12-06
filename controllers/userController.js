import User from '../models/user.js';

export function showLogin(req, res) {
  res.render('login', {msg: '', loggedin: req.session.loggedin, role: req.session.role});
}

export function logout(req, res) {
  req.session.destroy();
  res.redirect('/movies');
}

export function login(req, res) {
  User.findOne({where: {email: req.body.email, password: req.body.password}})
  .then((result) => {
    if (result) {
      req.session.loggedin = true;
      req.session.username = result.firstName;
      req.session.userid = result.id;
      req.session.role = result.role;
      res.redirect('/movies');
    } else {
      res.render('login', {msg: 'Wrong email or password', loggedin: req.session.loggedin, role: req.session.role});
    }
  })
  .catch((err) => {
    console.log(err);
  });
}

export function showRegister(req, res) {
  res.render('register', {data: {}, msg: '', loggedin: req.session.loggedin, role: req.session.role});
}

export function register(req, res) {
  User.findOne({where: {email: req.body.email}})
  .then((found) => {
    if (found) {
      res.render('register', {data: req.body, msg: 'This email is already registered', loggedin: req.session.loggedin, role: req.session.role});
    } else {
      User.create({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        password: req.body.password,
        role: 'user'
      })
      .then((result) => {
        res.redirect('/login');
      })
      .catch((err) => {
        res.render('register', {data: req.body, msg: err.message, loggedin: req.session.loggedin, role: req.session.role});
      });
    }
  })
  .catch((err) => {
    console.log(err);
  });
}