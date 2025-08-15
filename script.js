// Ambil elemen form dan hasil
const form = document.getElementById("messageForm");
const resultDiv = document.getElementById("result");
const greeting = document.getElementById("greeting");

// Event submit form
form.addEventListener("submit", function (e) {
  e.preventDefault(); // Mencegah reload halaman

  // Ambil nilai input
  const nama = form.nama.value.trim();
  const tanggal = form.tanggal.value;
  const gender = form.gender.value;
  const pesan = form.pesan.value.trim();

  // Validasi sederhana
  if (!nama || !tanggal || !gender || !pesan) {
    alert("Harap isi semua kolom!");
    return;
  }

  // Ubah greeting di banner
  greeting.textContent = `Hi ${nama}, Welcome To My Portfolio`;

  // Tampilkan hasil di kotak result
  resultDiv.innerHTML = `
    <h3>Hasil Pesan</h3>
    <p><strong>Nama:</strong> ${nama}</p>
    <p><strong>Tanggal Lahir:</strong> ${tanggal}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${pesan}</p>
    <p><em>Dikirim pada: ${new Date().toLocaleString()}</em></p>
  `;

  // Reset form
  form.reset();
});

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".portfolio-item");

  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add("show");
              observer.unobserve(entry.target); // biar animasi cuma sekali
          }
      });
  }, { threshold: 0.2 });

  items.forEach(item => observer.observe(item));
});
