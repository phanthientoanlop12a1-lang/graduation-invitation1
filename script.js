// ============================================
// 1) ĐỔI TÊN KHÁCH MỜI TẠI ĐÂY
// Ví dụ: const guestName = "Minh Anh";
// ============================================
const guestName = "[Lâm Khang]";

// Nếu muốn một link chung có thể tự điền tên qua URL:
// ten-website.netlify.app/?to=Minh%20Anh
const queryName = new URLSearchParams(window.location.search).get("to");
document.getElementById("guestName").textContent = queryName || guestName;

// Điều hướng từng trang bằng nút bấm. Không thể vuốt/kéo để tự sang trang.
const pages = [...document.querySelectorAll(".page")];
function goToPage(id) {
  pages.forEach(page => page.classList.toggle("active", page.id === id));
  window.scrollTo(0, 0);
}
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => goToPage(button.dataset.go));
});

// Bắt buộc nhấn vào phong thư mới mở màn và chuyển từ trang 1 sang trang 2.
document.getElementById("openLetter").addEventListener("click", function () {
  if (this.classList.contains("opening")) return;
  this.classList.add("opening");
  document.body.classList.add("curtain-open");
  window.setTimeout(() => {
    goToPage("page2");
    document.body.classList.remove("curtain-open");
    this.classList.remove("opening");
  }, 1150);
});
