document.addEventListener("DOMContentLoaded", () => {
  const toast = document.getElementById("toast-success");
  if (toast) {
    setTimeout(() => {
      toast.classList.add("animate-fade-out");
      setTimeout(() => toast.remove(), 500);
    }, 2000);
  }

  const errorToast = document.getElementById("toast-error");
  if (errorToast) {
    setTimeout(() => {
      errorToast.classList.add("animate-fade-out");
      setTimeout(() => errorToast.remove(), 500);
    }, 2000);
  }
});
