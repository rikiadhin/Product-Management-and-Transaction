const Category = require("../model/categories.model");

const index = async (req, res) => {
  try {
    const categories = await Category.query();

    res.status(200).json({
      status: 200,
      message: "OK!",
      data: categories,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error!",
    });
  }
};

const store = async (req, res) => {
  try {
    const category = await Category.query().insert({
      category_name: req.body.category_name,
    });
    req.flash("created", "Data successfully created!");
    res.redirect("/home");
  } catch (error) {
    console.error('error : ', error);
    req.flash("error", "Internal Server Error!");
    return res.redirect("/home");
  }
};

const show = async (req, res) => {
  try {
    const category = await Category.query().findById(req.params.id);

    res.status(200).json({
      status: 200,
      message: "OK!",
      data: category,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error!",
    });
  }
};

const update = async (req, res) => {
  try {
    const category = await Category.query()
      .findById(req.params.id)
      .patch({
        category_name: req.body.category_name
      });

    res.status(200).json({
      status: 200,
      message: "Success update!",
      data: category,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error!",
    });
  }
};

const destroy = async (req, res) => {
  try {
    const category = await Category.query().deleteById(req.params.id);

    res.status(200).json({
      status: 200,
      message: "Success delete!",
      data: category,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error!",
    });
  }
};

module.exports = {
  index,
  store,
  show,
  update,
  destroy,
};
