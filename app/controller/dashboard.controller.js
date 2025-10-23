const Product = require("../model/products.model");
const Category = require("../model/categories.model");
const cache = require("../../library/cache");

const viewDashboard = async (req, res) => {
  const created = req.flash("created");
  const error = req.flash("error");
  const products = await Product.query();
  const categories = await Category.query();
  const cart = await cache.get('cart') || {};
  const total_qty = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  return res.render("dashboard/index", {
    created,
    error,
    username: req.user.name,
    user_id: req.user.id,
    products,
    categories,
    total_qty
  });
};

const viewSuccess = async (req, res) => {
  return res.render("dashboard/success");
}

module.exports = {
  viewDashboard,
  viewSuccess
};
