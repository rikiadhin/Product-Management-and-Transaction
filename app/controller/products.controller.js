const Product = require("../model/products.model");

const index = async (req, res) => {
  try {
    const products = await Product.query();

    res.status(200).json({
      status: 200,
      message: "OK!",
      data: products,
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
    const { product_name, price, stock, category_id } = req.body;
    const imageCustom = req.file.customFilename;
    const data = {
      product_name,
      image: imageCustom,
      price: parseInt(price, 10),
      stock: parseInt(stock, 10),
      category_id: parseInt(category_id, 10),
    };
    await Product.query().insert(data);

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
    const product = await Product.query().findById(req.params.id);

    res.status(200).json({
      status: 200,
      message: "OK!",
      data: product,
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
    const product = await Product.query()
      .findById(req.params.id)
      .patch({
        product_name: req.body.product_name,
        image: req.body.image,
        price: req.body.price,
        stock: req.body.stock,
        category_id: req.body.category_id,
      });

    res.status(200).json({
      status: 200,
      message: "Success update!",
      data: product,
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
    await Product.query().deleteById(req.params.id);
    req.flash("created", "Data successfully deleted!");
    res.redirect("/home");
  } catch (error) {
    console.error('error : ', error);
    req.flash("error", "Internal Server Error!");
    return res.redirect("/home");
  }
};

module.exports = {
  index,
  store,
  show,
  update,
  destroy,
};
