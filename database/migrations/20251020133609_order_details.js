/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable("order_details", (table) => {
    table.increments("id").primary().unsigned();
    table.integer('order_id').unsigned();
    table.foreign("order_id").references("id").inTable("orders").onDelete("RESTRICT").onUpdate("CASCADE");
    table.integer('product_id').unsigned();
    table.foreign("product_id").references("id").inTable("products").onDelete("RESTRICT").onUpdate("CASCADE");
    table.integer("price");
    table.integer("quantity");
    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());
    table.timestamp("deleted_at").nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
return knex.schema.dropTable("order_details");
};
