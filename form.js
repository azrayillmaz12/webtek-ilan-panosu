// form.js: başvuru formu doğrulandıktan sonra sayfayı yenilemeden "alınır".
const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

// Tarayıcı doğrulaması geçilmeden "submit" olayı hiç tetiklenmez.
form.addEventListener("submit", (olay) => {
  olay.preventDefault();          // sayfa yenilenmesin
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();
});