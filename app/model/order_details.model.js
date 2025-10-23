const db = require("../../config/database");

const { Model } = require("objection");

Model.knex(db);

class OrderDetail extends Model {
  static get tableName() {
    return "order_details";
  }

  static get jsonSchema() {
    return {
      type: "object",

      required: ["order_id", "product_id", "price", "quantity"],

      properties: {
        order_id: {
          type: "integer",
        },
        product_id: {
          type: "integer",
        },
        price: {
          type: "integer",
        },
        quantity: {
          type: "integer",
        }
      },
    };
  }
  static get relationMappings() {
    const Order = require("./orders.model");
    const Product = require("./products.model");
    return {
      order: {
        relation: Model.BelongsToOneRelation,
        modelClass: Order,
        join: {
          from: "order_details.order_id",
          to: "orders.id",
        },
      },
      product: {
        relation: Model.BelongsToOneRelation,
        modelClass: Product,
        join: {
          from: "order_details.product_id",
          to: "products.id",
        },
      },
    };
  }
}

module.exports = OrderDetail;
