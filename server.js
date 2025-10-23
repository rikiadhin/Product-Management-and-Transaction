require("dotenv").config();

const hbs = require("hbs");
const path = require("path");
const cors = require("cors");
const flash = require('connect-flash');
const swaggerDocs = require("./swagger");
const bodyParser = require("body-parser");
const session = require('express-session');
const cookieParser = require('cookie-parser')

let port = process.env.APP_PORT || "8000";
let host = process.env.APP_HOST || "localhost";

var express = require("express");
var app = express();

app.use(cors());
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.APP_KEY,
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));
app.use(flash());
app.use(express.static('public'))
app.set("view engine", "hbs");
app.set("views", "./views");
hbs.registerPartials(path.join(__dirname, "views/partials/"));
hbs.registerHelper('multiply', function (a, b) { return a * b });
app.use('/storage', express.static(path.join(__dirname, 'storage')));

const routes = require("./routes");
routes(app, "/");

swaggerDocs.swagger(app);

app.get("/", (req, res) => {
  res.render("welcome", {
    text: "Hello, It's Work!",
  });
});

app.listen(port, () => {
  console.log(`listening on http://${host}:${port}`);
});
