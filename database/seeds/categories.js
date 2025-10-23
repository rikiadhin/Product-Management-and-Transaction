/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex('categories').del()
  await knex('categories').insert([
    { category_name: 'Makanan Ringan' },
    { category_name: 'Teh' },
    { category_name: 'Coffee' },
    { category_name: 'Mie' },
    { category_name: 'Roti' },
    { category_name: 'Nasi' },
  ]);
};
