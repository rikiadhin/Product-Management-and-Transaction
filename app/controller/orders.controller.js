const Order = require("../model/orders.model");
const knex = require('../../config/database');
const cache = require("../../library/cache");
const Product = require("../model/products.model");

const store = async (req, res) => {
  try {
    console.log('body', req.body);
    const { user_id, total, customer_name, product } = req.body;

    if (!product) {
      return res.status(400).json({ message: 'Data produk tidak ditemukan' });
    }

    const product_list = JSON.parse(product);

    if (!Array.isArray(product_list) || product_list.length === 0) {
      return res.status(400).json({ message: 'Produk tidak boleh kosong' });
    }

    await knex.transaction(async (trx) => {
      const [order_id] = await trx('orders')
        .insert(
          { user_id, customer_name, total },
          ['id']
        );

      console.log('🆕 Order ID baru:', order_id.id);
      console.log('🆕 Order ID baru:', order_id);

      const orderId = order_id.id || order_id;

      const orderDetails = product_list.map((p) => ({
        order_id: orderId,
        product_id: p.id || p.product_id,
        price: p.price,
        quantity: p.quantity
      }));
      await trx('order_details').insert(orderDetails);
    });

    cache.clear();
    return res.redirect("/home/success");
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error!",
    });
  }
};

const add_to_cart = async (req, res) => {
  try {
    const { product_id } = req.body;

    if (!product_id) {
      return res.status(400).json({ message: 'product_id wajib diisi' });
    }

    // Gunakan key statis global (keranjang tunggal / sesi)
    const cart_key = 'cart';

    // Ambil cart yang sudah ada
    let cart = await cache.get(cart_key);

    if (!cart) {
      cart = {};
    }

    // Jika produk sudah ada → tambah jumlah
    if (cart[product_id]) {
      cart[product_id] += 1;
    } else {
      cart[product_id] = 1;
    }

    // Simpan kembali ke cache
    await cache.set(cart_key, cart);
    const total_qty = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const products = await Product.query().whereIn('id', Object.keys(cart).map(Number));
    const total_amount = products.reduce((t, p) => t + p.price * (cart[p.id] || 0), 0);
    return res.status(200).json({
      message: 'Produk berhasil ditambahkan ke keranjang',
      cart,
      total_qty,
      total_amount
    });
  } catch (error) {
    console.error('Gagal tambah ke cache:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

const decrease_from_cart = async (req, res) => {
  try {
    const { product_id } = req.body;

    if (!product_id) {
      return res.status(400).json({ message: 'product_id wajib diisi' });
    }

    const cart_key = 'cart';

    // Ambil cart dari cache
    let cart = await cache.get(cart_key);

    if (!cart || !cart[product_id]) {
      return res.status(404).json({ message: 'Produk tidak ditemukan di keranjang' });
    }

    // Kurangi qty 1
    cart[product_id] -= 1;

    // Jika qty jadi 0, hapus dari cart
    if (cart[product_id] <= 0) {
      delete cart[product_id];
    }

    // Simpan kembali ke cache
    await cache.set(cart_key, cart);

    // Hitung ulang total quantity dan total amount
    const total_qty = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const products = await Product.query().whereIn('id', Object.keys(cart).map(Number));
    const total_amount = products.reduce((t, p) => t + p.price * (cart[p.id] || 0), 0);

    return res.status(200).json({
      message: 'Jumlah produk berhasil dikurangi',
      cart,
      total_qty,
      total_amount
    });

  } catch (error) {
    console.error('Gagal mengurangi dari keranjang:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

const ordered_data = async (req, res) => {
  try {
    const cart_key = 'cart';
    const cart = await cache.get(cart_key) || {};
    const total_qty = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    if (!cart || Object.keys(cart).length === 0) {
      return res.render('dashboard/cart', {
        products: [],
        total_qty,
        username: req.user.name,
        user_id: req.user.id,
      });
    }

    const cart_product_ids = Object.keys(cart).map(id => parseInt(id));

    const all_products = await Product.query();

    const filtered_products = all_products
      .filter(product => cart_product_ids.includes(product.id))
      .map(product => ({
        ...product,
        quantity: cart[product.id],
        price: Number(product.price)
      }));
    const total_amount = filtered_products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    res.render('dashboard/cart', {
      username: req.user.name,
      user_id: req.user.id,
      products: filtered_products,
      products_json: JSON.stringify(filtered_products),
      total_qty,
      total_amount
    });

  } catch (err) {
    console.error('Gagal render keranjang:', err);
    res.status(500).send('Terjadi kesalahan saat mengambil keranjang');
  }
};

const remove_from_cart = async (req, res) => {
  try {
    const { product_id } = req.body;

    if (!product_id) {
      return res.status(400).json({ message: 'product_id wajib diisi' });
    }

    const cart_key = 'cart';

    // Ambil cart dari cache
    let cart = await cache.get(cart_key);

    if (!cart || !cart[product_id]) {
      return res.status(404).json({ message: 'Produk tidak ditemukan di keranjang' });
    }

    // Hapus item dari cart
    delete cart[product_id];

    // Simpan kembali
    await cache.set(cart_key, cart);

    const total_qty = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const products = await Product.query().whereIn('id', Object.keys(cart).map(Number));
    const total_amount = products.reduce((t, p) => t + p.price * (cart[p.id] || 0), 0);
    return res.status(200).json({
      message: 'Produk berhasil dihapus dari keranjang',
      cart,
      total_qty,
      total_amount
    });

  } catch (error) {
    console.error('Gagal hapus dari cache:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = {
  store,
  add_to_cart,
  ordered_data,
  remove_from_cart,
  decrease_from_cart
};
