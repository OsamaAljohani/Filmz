export const checkLogin = (req, res, next) => {
  if (req.session.loggedin == null) {
    res.redirect('/login');
  } else {
    next();
  }
}

export const checkAdmin = (req, res, next) => {
  if (req.session.role == 'admin') {
    next();
  } else {
    res.status(403).render('error', {title: '403 - Access denied', msg: 'Only admins can open this page.', loggedin: req.session.loggedin, role: req.session.role});
  }
}