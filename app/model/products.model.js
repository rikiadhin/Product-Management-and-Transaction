const db = require("../../config/database");

const { Model } = require("objection");

Model.knex(db);

class Product extends Model {
  static get tableName() {
    return "products";
  }

  static get jsonSchema() {
    return {
      type: "object",

      required: ["product_name", "image", "price", "stock", "category_id"],

      properties: {
        product_name: {
          type: "string",
        },
        image: {
          type: "string",
        },
        price: {
          type: "integer",
        },
        stock: {
          type: "integer",
        },
        category_id: {
          type: "integer",
        },
      },
    };
  }

  static get relationMappings() {
    const Category = require("./categories.model");
    return {
      category: {
        relation: Model.BelongsToOneRelation,
        modelClass: Category,
        join: {
          from: "products.category_id",
          to: "categories.id",
        },
      },
    };
  }
}

module.exports = Product;
