document.addEventListener('DOMContentLoaded', () => {

  const formatRupiah = num =>
    'Rp ' + (num || 0).toLocaleString('id-ID');

  // Fungsi helper untuk update count di ikon cart
  const updateCartCount = total => {
    const span = document.getElementById('cart-count');
    if (span) span.textContent = total;
    localStorage.setItem('cart_qty', total); // sinkron antar halaman
  };

  // Fungsi helper untuk update total harga di navbar
  const updateCartAmount = total => {
    const amount = document.getElementById('amount-count');
    if (amount) amount.textContent = formatRupiah(total);
    // Update label total di dalam modal (class input-amount)
    document.querySelectorAll('label.input-amount').forEach(label => {
      label.textContent = formatRupiah(total);
    });

    // Update input hidden total di dalam modal
    document.querySelectorAll('input.input-amount').forEach(input => {
      input.value = total;
    });
    localStorage.setItem('cart_amount', total);
  };

  // Update subtotal satu baris
  const updateSubtotal = (row, price, qty) => {
    const subtotalCell = row.querySelector('.subtotal');
    if (subtotalCell) subtotalCell.textContent = formatRupiah(price * qty);
  };

  // Hitung ulang total_amount seluruh produk di tabel
  const recalcTotalAmount = () => {
    let total = 0;
    document.querySelectorAll('tbody tr').forEach(row => {
      const priceText = row.querySelector('.price')?.textContent.replace(/\D/g, '');
      const qtyText = row.querySelector('span[id^="qty-"]')?.textContent;
      const price = parseInt(priceText || 0);
      const qty = parseInt(qtyText || 0);
      total += price * qty;
    });
    updateCartAmount(total);
  };

  // Event listener untuk tombol + dan -
  document.body.addEventListener('click', async e => {
    const incBtn = e.target.closest('.increase-qty');
    const decBtn = e.target.closest('.decrease-qty');
    const delBtn = e.target.closest('.delete-item');
    const openBtn = document.getElementById('addCustomerBtn');

    if (!incBtn && !decBtn && !delBtn) return;
    if (openBtn) {
      const total = parseInt(localStorage.getItem('cart_amount') || 0);
      updateCartAmount(total);
    }
    const button = incBtn || decBtn || delBtn;
    const product_id = button.dataset.productId;
    const url = incBtn ? '/add-to-cart'
      : decBtn ? '/decrease-from-cart'
        : '/remove-from-cart';

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id })
      });
      const data = await res.json();

      if (!res.ok) {
        alert(data.message || 'Gagal memperbarui keranjang');
        return;
      }

      updateCartCount(data.total_qty);
      updateCartAmount(data.total_amount);

      // Jika delete
      if (delBtn) {
        button.closest('tr')?.remove();
        if (data.total_qty === 0) location.reload();
        return;
      }

      // Update qty di UI
      const qtySpan = document.getElementById(`qty-${product_id}`);
      const row = qtySpan.closest('tr');
      const priceText = row.querySelector('.price')?.textContent.replace(/\D/g, '');
      const price = parseInt(priceText || 0);
      const qty = data.cart[product_id] || 0;
      console.log('price', price);
      console.log('qty', qty);

      if (qtySpan) qtySpan.textContent = qty;
      updateSubtotal(row, price, qty);
      recalcTotalAmount();

    } catch (err) {
      console.error('Gagal update keranjang:', err);
    }
  });

  // Sinkronisasi antar tab (localStorage)
  window.addEventListener('storage', e => {
    if (e.key === 'cart_qty') {
      const span = document.getElementById('cart-count');
      if (span) span.textContent = e.newValue || 0;
    }
    if (e.key === 'cart_amount') {
      const amount = document.getElementById('amount-count');
      if (amount) amount.textContent = formatRupiah(e.newValue);
    }
  });
});
