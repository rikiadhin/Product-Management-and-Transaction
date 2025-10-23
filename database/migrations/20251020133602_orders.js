/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable("orders", (table) => {
    table.increments("id").primary().unsigned();
    table.integer('user_id').unsigned();
    table.foreign("user_id").references("id").inTable("users").onDelete("RESTRICT").onUpdate("CASCADE");
    table.string("customer_name");
    table.integer("total");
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
    return knex.schema.dropTable("orders");
};
