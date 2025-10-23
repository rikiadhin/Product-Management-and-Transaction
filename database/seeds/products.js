/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex('products').del()
  await knex('products').insert([
    // { product_name: 'Nasi Goreng', image: 'nasi-goreng.png', price: 13000, stock: 5, category_id: 6 },
    // { product_name: 'Nasi Campur', image: 'nasi-campur.png', price: 14000, stock: 7, category_id: 6 },
    // { product_name: 'Cap Cay', image: 'cap-cay.png', price: 15000, stock: 9, category_id: 4 },
    // { product_name: 'Es Teh', image: 'teh.png', price: 10000, stock: 10, category_id: 2 },
    // { product_name: 'Capucino', image: 'coffee.png', price: 12000, stock: 8, category_id: 3 },
    // { product_name: 'Roti Bakar', image: 'roti.png', price: 8000, stock: 12, category_id: 5 },
    // { product_name: 'Mie Ayam', image: 'mie-ayam.png', price: 11000, stock: 6, category_id: 4 },
  ]);
};
