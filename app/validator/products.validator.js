const { check, validationResult } = require("express-validator");

const store = [
  check("product_name").not().isEmpty().withMessage("name can not be empty!"),
  check("price").not().isEmpty().bail().isInt({ min: 0 }).withMessage("price can not be empty!"),
  check("stock").not().isEmpty().bail().isInt({ min: 0 }).withMessage("stock can not be empty!"),
  check("category_id").not().isEmpty().bail().isInt({ min: 1 }).withMessage("category can not be empty!"),

  (req, res, next) => {
    if (!req.file) {
      req.flash("error", "Image cannot be empty!");
      res.redirect("/home");
    }
    const errors = validationResult(req);

    let error_data = errors.array().map((error) => {
      return {
        item_name: error.param,
        message: error.msg,
      };
    });

    if (!errors.isEmpty()) {
      req.flash("error", error_data[0].message);
      res.redirect("/home");
    }
    else {
      next();
    }
  },
];

const update = [
  check("product_name").not().isEmpty().withMessage("name can not be empty!"),
  check("price").not().isEmpty().bail().isInt({ min: 0 }).withMessage("price can not be empty!"),
  check("stock").not().isEmpty().bail().isInt({ min: 0 }).withMessage("stock can not be empty!"),
  check("category_id").not().isEmpty().bail().isInt({ min: 1 }).withMessage("category can not be empty!"),

  (req, res, next) => {
    if (!req.file) {
      req.flash("error", "Image cannot be empty!");
      res.redirect("/home");
    }
    const errors = validationResult(req);

    let error_data = errors.array().map((error) => {
      return {
        item_name: error.param,
        message: error.msg,
      };
    });

    if (!errors.isEmpty()) {
      req.flash("error", error_data[0].message);
      res.redirect("/home");
    }
    else {
      next();
    }
  },
];

module.exports = {
  store,
  update,
};
