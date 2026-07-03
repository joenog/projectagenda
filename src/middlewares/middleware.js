exports.middlewareGlobal = (req, res, next) => {
  console.log("Passei no middleware Global.")
  if(req.body) {
    req.body.cliente = req.body.cliente.replace("Alencar", "Não use alencar!!");
    console.log(`O nome do cliente é ${req.body.cliente}`);
  }
  next();
};

exports.checkCsrfError = (err, req, res, next) => {
  if(err && err.code === "EBADCSRFTOKEN") {
    return res.render('404');
  }
};

exports.csrfMiddleware = (req, res, next) => {
  res.locals.csrfToken = req.csrfToken()
  next();
};
