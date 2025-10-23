const bcrypt = require("bcryptjs/dist/bcrypt");
const jsonwebtoken = require("jsonwebtoken");

const User = require("../model/user.model");

const viewLogin = (req, res) => {
  const success = req.flash("success");
  const error = req.flash("error");
  res.render("auth/login", { success, error });
};

const login = async (req, res) => {
  try {
    const user = await User.query()
      .select([
        "users.id",
        "users.name",
        "users.email",
        "users.password"
      ])
      .where("email", req.body.email)
      .first();

    if (user && (await bcrypt.compare(req.body.password, user.password))) {
      const user_data = await User.query()
        .select([
          "users.id",
          "users.name",
          "users.email"
        ])
        .where("id", user.id)
        .first();

      const token = jsonwebtoken.sign(user_data.toJSON(), process.env.APP_KEY, {
        expiresIn: "2h",
      });

      res.cookie('user_token', token, { maxAge: 10 * 3600 * 1000, httpOnly: true });
      req.flash("created", "Login berhasil! Selamat datang");
      return res.redirect("/home");

    } else {
      req.flash("error", "Invalid email or password!");
      return res.redirect("/login");
    }
  } catch (error) {
    console.error('error : ', error);
    req.flash("error", "Internal Server Error!");
    return res.redirect("/login");
  }
};

const viewRegister = (req, res) => {
  const success = req.flash("success");
  const error = req.flash("error");
  res.render("auth/register", { success, error });
};

const register = async (req, res) => {
  try {
    let userCheck = await User.query().where("email", req.body.email).first();
    if (userCheck) {
      req.flash("error", "Email already exist, please choose another!");
      return res.redirect("/register");
    }

    await User.query().insert({
      name: req.body.name,
      email: req.body.email,
      password: await bcrypt.hash(req.body.password, 10),
    });

    req.flash("success", "Register berhasil! Silahkan login");
    return res.redirect("/login");

  } catch (error) {
    console.error('error : ', error);
    req.flash("error", "Internal Server Error!");
    return res.redirect("/register");
  }
};

module.exports = {
  viewLogin,
  login,
  viewRegister,
  register,
};
