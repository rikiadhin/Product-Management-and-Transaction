const { check, validationResult } = require("express-validator");

const login = [
  check("email").not().isEmpty().withMessage("email can not be empty!"),
  check("password").not().isEmpty().withMessage("password can not be empty!"),

  (req, res, next) => {
    const errors = validationResult(req);

    let error_data = errors.array().map((error) => {
      return {
        item_name: error.param,
        message: error.msg,
      };
    });

    if (!errors.isEmpty())
      return res.render("auth/login", {
        errors: error_data,
      });
    else
      next();
  },
];

const register = [
  check("name").not().isEmpty().withMessage("name can not be empty!"),
  check("email").not().isEmpty().withMessage("email can not be empty!"),
  check("password").not().isEmpty().withMessage("password can not be empty!"),

  (req, res, next) => {
    const errors = validationResult(req);

    let error_data = errors.array().map((error) => {
      return {
        item_name: error.param,
        message: error.msg,
      };
    });

    if (!errors.isEmpty())
      return res.render("auth/register", {
        errors: error_data,
      });
    else
      next();
  },
];

module.exports = {
  login,
  register,
};
