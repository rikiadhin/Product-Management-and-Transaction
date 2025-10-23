const { check, validationResult } = require("express-validator");

const store = [
  check("category_name").not().isEmpty().withMessage("name can not be empty!"),

  (req, res, next) => {
    const errors = validationResult(req);

    let error_data = errors.array().map((error) => {
      return {
        item_name: error.param,
        message: error.msg,
      };
    });

    if (!errors.isEmpty()) {
      req.flash("error", "Name cannot be empty!");
      res.redirect("/home");
    } else {
      next();
    }
  },
];

const update = [
  check("category_name").not().isEmpty().withMessage("name can not be empty!"),

  (req, res, next) => {
    const errors = validationResult(req);

    let error_data = errors.array().map((error) => {
      return {
        item_name: error.param,
        message: error.msg,
      };
    });

    if (!errors.isEmpty()) {
      req.flash("error", "Name cannot be empty!");
      res.redirect("/home");
    } else {
      next();
    }
  },
];

module.exports = {
  store,
  update,
};
