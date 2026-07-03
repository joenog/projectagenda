const express = require("express"); 
const app = express(); 
const path = require("path"); 
const dotenv = require("dotenv");

// 1. Configuração inicial do ambiente
dotenv.config();

// 1.1 Configuracão de segurança
const helmet = require("helmet");
const csrf = require("csurf");

const routes = require("./routes");
const {middlewareGlobal, checkCsrfError, csrfMiddleware} = require("./src/middlewares/middleware"); // meus próprios middlewares

//2. mongo connection
const mongoose = require("mongoose");
const connectionString = process.env.CONNECTION_STRING;
mongoose.connect(connectionString)
  .then( () => {
    app.emit("pronto");
  }).catch( e => console.log(e) );

// 3. Middlewares de Terceiros (Sessão e Flash)
const session = require("express-session"); 
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");

app.use(session({
  secret: "segredo",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.CONNECTION_STRING,
    touchAfter: 24 * 3600
  }),
  cookie: {
    maxAge: 1000 * 60 * 60,
    httpOnly: true
  }
}));
app.use(flash());
app.use(helmet());
app.use(csrf());

// 4. Parsers e Arquivos Estáticos (Devem vir ANTES dos seus middlewares e rotas)
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 
app.use(express.static(path.resolve(__dirname, "public")));

// 5. Configuração da View Engine
app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "src", "views"));

// Meus propios middlewares
app.use(middlewareGlobal);
app.use(checkCsrfError);
app.use(csrfMiddleware);

app.use(routes);

// 8. Inicialização do Servidor
app.on("pronto", () => { 
  app.listen(3000, () => {
    console.log("Acessar http://localhost:3000");
    console.log("Server executado com sucesso...");
  });
});