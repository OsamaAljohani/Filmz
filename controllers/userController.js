import User from '../models/user.js';

export function showLogin(req, res) {
  res.render('login', {msg: '', loggedin: req.session.loggedin});
}

export function login(req, res) {
  User.findOne({where: {email: req.body.email, password: req.body.password}})
  .then((result) => {
    if (result) {
      req.session.loggedin = true;
      req.session.username = result.firstName;
      res.redirect('/movies');
    } else {
      res.render('login', {msg: 'Wrong email or password', loggedin: req.session.loggedin});
    }
  })
  .catch((err) => {
    console.log(err);
  });
}