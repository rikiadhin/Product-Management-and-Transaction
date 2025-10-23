// Modal hapus produk
const deleteModal = document.getElementById('deleteModal');
const closeDeleteModal = document.getElementById('closeDeleteModal');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
let deleteUrl = '';

if (deleteModal) {
  // Saat klik tombol hapus di daftar
  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      deleteUrl = button.dataset.action;
      deleteModal.classList.remove('hidden');
    });
  });

  // Tutup modal
  [closeDeleteModal, cancelDeleteBtn].forEach(el => {
    if (el) el.addEventListener('click', () => {
      deleteModal.classList.add('hidden');
    });
  });

  // Klik di luar modal
  deleteModal.addEventListener('click', (e) => {
    if (e.target === deleteModal) deleteModal.classList.add('hidden');
  });

  // Tombol konfirmasi hapus (pakai fetch DELETE)
  if (confirmDeleteBtn) {
    confirmDeleteBtn.addEventListener('click', () => {
      if (!deleteUrl) return;

      fetch(deleteUrl, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
          // Tambah header Authorization kalau kamu pakai token
        }
      })
        .then(response => {
          if (!response.ok) throw new Error('Gagal menghapus produk');
          return response.json(); // Atau .text() tergantung respon dari server kamu
        })
        .then(data => {
          console.log('Produk dihapus:', data);
          // Bisa redirect atau reload
          window.location.reload();
        })
        .catch(error => {
          console.error('Error saat menghapus:', error);
          alert('Terjadi kesalahan saat menghapus produk.');
        })
        .finally(() => {
          deleteModal.classList.add('hidden');
        });
    });
  }
}
