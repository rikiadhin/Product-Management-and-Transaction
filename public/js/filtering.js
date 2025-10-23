document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.category-tab');
  const productGrid = document.querySelector('.grid');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const categoryId = tab.dataset.categoryId;

      // Ganti warna tab aktif
      tabs.forEach(t => t.classList.remove('bg-blue-600', 'text-white'));
      tabs.forEach(t => t.classList.add('bg-gray-200', 'text-blue-600'));
      tab.classList.add('bg-blue-600', 'text-white');
      tab.classList.remove('bg-gray-200', 'text-blue-600');

      // Filter produk berdasarkan kategori
      let filteredProducts = allProducts;
      if (categoryId) {
        filteredProducts = allProducts.filter(p => String(p.category_id) === categoryId);
      }

      renderProducts(filteredProducts);
    });
  });

  function renderProducts(products) {
    productGrid.innerHTML = '';

    if (products.length === 0) {
      productGrid.innerHTML = '<p class="text-gray-500 col-span-full">Tidak ada produk untuk kategori ini.</p>';
      return;
    }

    products.forEach(product => {
      const productCard = document.createElement('div');
      productCard.className = 'bg-white p-4 rounded-2xl shadow hover:shadow-lg transition flex flex-col justify-between';

      productCard.innerHTML = `
        <img src="/images/products/product1.png" alt="${product.product_name}" class="w-full h-44 object-cover rounded-lg mb-4" />
        <div class="flex flex-col flex-1">
          <h3 class="font-semibold text-gray-800 text-base leading-tight mb-1">${product.product_name}</h3>
          <div class="flex items-center justify-between mb-2">
            <p class="text-green-600 font-bold text-lg">Rp. ${product.price}</p>
            <p class="text-xs text-gray-500">Stok: <span class="font-medium text-gray-700">${product.stock}</span></p>
          </div>
        </div>
        <div class="flex gap-2 mt-2">
          <button class="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">+ Keranjang</button>
          <button data-action="/product/${product.id}" class="delete-btn bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-lg text-red-600 border border-red-600 hover:text-red-700 transition">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      `;

      productGrid.appendChild(productCard);
    });

    bindDeleteButtons(); // Re-bind delete button events
  }

  function bindDeleteButtons() {
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
      button.addEventListener('click', e => {
        e.preventDefault();
        const action = button.dataset.action;
        const deleteModal = document.getElementById('deleteModal');
        const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
        deleteModal.classList.remove('hidden');

        confirmDeleteBtn.onclick = () => {
          fetch(action, { method: 'DELETE' })
            .then(res => {
              if (!res.ok) throw new Error('Gagal menghapus');
              return res.json();
            })
            .then(() => window.location.reload())
            .catch(err => alert(err.message));
        };
      });
    });
  }

  // Render awal (semua produk)
  // renderProducts(allProducts);
});
