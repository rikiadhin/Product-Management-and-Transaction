const db = require("../../config/database");

const { Model } = require("objection");

Model.knex(db);

class Order extends Model {
  static get tableName() {
    return "orders";
  }

  static get jsonSchema() {
    return {
      type: "object",

      required: ["user_id", "customer_name", "total"],

      properties: {
        user_id: {
          type: "integer",
        },
        customer_name: {
          type: "string",
        },
        total: {
          type: "integer",
        }
      },
    };
  }

  static get relationMappings() {
    const User = require("./user.model");
    return {
      user: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: {
          from: "orders.user_id",
          to: "users.id",
        },
      },
    };
  }
}

module.exports = Order;
