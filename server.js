const express = require("express");
const session = require("express-session");
const nocache = require("nocache");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(nocache());

app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 600000 }, // session 10 min
  })
);

app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

const USER = { username: "admin", password: "admin123" };

app.get("/", (req, res) => {
  if (req.session.isAuth) return res.redirect("/home");
  res.render("login", { message: null });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    req.session.isAuth = true;
    return res.redirect("/home");
  }

  return res.render("login", { message: "Incorrect username or password" });
});

app.get("/home", (req, res) => {
  if (!req.session.isAuth) return res.redirect("/");
  res.render("home");
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
