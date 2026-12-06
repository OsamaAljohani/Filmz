export const notFound = (req, res, next) => {
  res.status(404).render('error', {title: '404 - Page not found', msg: 'The page you are looking for does not exist.', loggedin: req.session.loggedin, role: req.session.role});
}

export const errorHandler = (err, req, res, next) => {
  console.log(err);
  res.status(500).render('error', {title: '500 - Server error', msg: 'Something went wrong on the server.', loggedin: req.session.loggedin, role: req.session.role});
}