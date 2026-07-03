const HomeModel = require('../models/HomeModel');

HomeModel.find()
.then(dados => console.log(dados))
.catch(e => console.log(e));

exports.paginaInicial = (req, res) => {
  //res.session.usuario = {nome: 'calos', logado: true}
  res.render("index");
  return;
}

exports.trataPost = (req, res) => {
  res.send(req.body);
}
