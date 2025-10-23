const AuthRouter = require("./auth");
const UserRouter = require("./user");
const CategoryRouter = require("./categories");
const ProductRouter = require("./products");
const DashboardRouter = require("./dashboard");
const OrderRouter = require("./order");

const routes = (app, prefix) => {
  app.use(prefix, AuthRouter);
  app.use(prefix, UserRouter);
  app.use(prefix, DashboardRouter);
  app.use(prefix, CategoryRouter);
  app.use(prefix, ProductRouter);
  app.use(prefix, ProductRouter);
  app.use(prefix, OrderRouter);
};

module.exports = routes;
