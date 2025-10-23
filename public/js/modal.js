document.addEventListener("DOMContentLoaded", () => {
  function setupModal(openBtnId, modalId, closeBtnId, cancelBtnId) {
    const openBtn = document.getElementById(openBtnId);
    const modal = document.getElementById(modalId);
    const closeBtn = document.getElementById(closeBtnId);
    const cancelBtn = document.getElementById(cancelBtnId);

    if (!openBtn || !modal) return;

    const openModal = () => {
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    };
    const closeModal = () => {
      modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    };

    openBtn.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Setup modal kategori
  setupModal('addCategoryBtn', 'categoryModal', 'closeCategoryModal', 'cancelCategoryBtn');

  // Setup modal produk
  setupModal('addProductBtn', 'productModal', 'closeProductModal', 'cancelProductBtn');

  // Setup modal add nama customer
  setupModal('addCustomerBtn', 'customerModal', 'closeCustomerModal', 'cancelCustomerBtn');

});
