
const form = document.getElementById("messageForm");
const resultDiv = document.getElementById("result");
const greeting = document.getElementById("greeting");

function getZodiacSign(day, month) {
    const zodiacs = [
        { sign: "♑ Capricorn", start: [12, 22], end: [1, 19] },
        { sign: "♒ Aquarius", start: [1, 20], end: [2, 18] },
        { sign: "♓ Pisces", start: [2, 19], end: [3, 20] },
        { sign: "♈ Aries", start: [3, 21], end: [4, 19] },
        { sign: "♉ Taurus", start: [4, 20], end: [5, 20] },
        { sign: "♊ Gemini", start: [5, 21], end: [6, 20] },
        { sign: "♋ Cancer", start: [6, 21], end: [7, 22] },
        { sign: "♌ Leo", start: [7, 23], end: [8, 22] },
        { sign: "♍ Virgo", start: [8, 23], end: [9, 22] },
        { sign: "♎ Libra", start: [9, 23], end: [10, 22] },
        { sign: "♏ Scorpio", start: [10, 23], end: [11, 21] },
        { sign: "♐ Sagittarius", start: [11, 22], end: [12, 21] }
    ];
    
    for (let zodiac of zodiacs) {
        if ((month === zodiac.start[0] && day >= zodiac.start[1]) || 
            (month === zodiac.end[0] && day <= zodiac.end[1])) {
            return zodiac.sign;
        }
    }
    return "✨ Misterius";
}

function generateUniqueMessage(name, gender, zodiac) {
    const messages = {
        male: [
            `🌟 ${name}, pria tangguh berbintang ${zodiac}!`,
            `🦁 ${name}, si pemimpin yang berkarisma!`,
            `⚡ ${name}, petualang handal dengan aura kuat!`
        ],
        female: [
            `💎 ${name}, wanita elegan dengan aura ${zodiac}!`,
            `🌸 ${name}, si cantik jelita dengan pesona alami!`,
            `✨ ${name}, ratu sejati dengan hati emas!`
        ],
        other: [
            `🌈 ${name}, makhluk unik dengan aura ${zodiac}!`,
            `🎨 ${name}, kanvas hidup yang penuh warna!`,
            `🔮 ${name}, misteri indah yang tak terungkap!`
        ]
    };
    
    const genderKey = messages[gender] ? gender : 'other';
    const randomIndex = Math.floor(Math.random() * messages[genderKey].length);
    return messages[genderKey][randomIndex];
}

function getAuraColor(day) {
    const colors = [
        { color: "#FF6B6B", name: "🔥 Merah Api - Semangat tak terbendung" },
        { color: "#4ECDC4", name: "🌊 Biru Kehidupan - Kedamaian abadi" },
        { color: "#45B7D1", name: "☁️ Langit Cerah - Pikiran jernih" },
        { color: "#96CEB4", name: "🌿 Hijau Alam - Harmoni sempurna" },
        { color: "#FECA57", name: "⭐ Emas Mentari - Kekayaan spiritual" },
        { color: "#B983FF", name: "💜 Ungi Misterius - Intuisi tinggi" },
        { color: "#FD79A8", name: "💖 Merah Muda - Cinta sejati" }
    ];
    return colors[day % colors.length];
}

form.addEventListener("submit", function (e) {
  e.preventDefault(); 
  const nama = form.nama.value.trim();
  const tanggal = form.tanggal.value;
  const gender = form.gender.value;
  const pesan = form.pesan.value.trim();

  if (!nama || !tanggal || !gender || !pesan) {
    alert("Harap isi semua kolom!");
    return;
  }

  const birthDate = new Date(tanggal);
  const day = birthDate.getDate();
  const month = birthDate.getMonth() + 1;
  const zodiac = getZodiacSign(day, month);
  const aura = getAuraColor(day);
  const uniqueMessage = generateUniqueMessage(nama, gender, zodiac);

  resultDiv.innerHTML = `
    <div class="loading-animation">
      <div class="spinner"></div>
      <p>✨ Sedang menganalisis aura unik kamu...</p>
    </div>
  `;

  setTimeout(() => {
    greeting.style.opacity = "0";
    setTimeout(() => {
      greeting.textContent = `✨ ${nama}, ${zodiac} yang luar biasa! ✨`;
      greeting.style.opacity = "1";
    }, 300);
    resultDiv.innerHTML = `
      <div class="message-card" style="border-left: 4px solid ${aura.color};">
        <div class="message-header">
          <h3>🎆 Pesan Khusus untuk ${nama} 🎆</h3>
          <div class="zodiac-badge">${zodiac}</div>
        </div>
        
        <div class="aura-section">
          <h4>${aura.name}</h4>
          <div class="aura-visual" style="background: linear-gradient(135deg, ${aura.color}, #ffffff50);"></div>
        </div>
        
        <div class="personal-message">
          <p class="unique-greeting">${uniqueMessage}</p>
          <blockquote class="user-message">
            <span class="quote-mark">"</span>
            ${pesan}
            <span class="quote-mark">"</span>
          </blockquote>
        </div>
        
        <div class="birth-info">
          <p><strong>🎂 Lahir pada:</strong> ${birthDate.toLocaleDateString('id-ID', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
          <p><strong>🌟 Aura Dominan:</strong> ${aura.name.split(' - ')[1]}</p>
        </div>
        
        <div class="timestamp">
          <p>✨ Pesan ini tercipta pada: ${new Date().toLocaleString('id-ID')}</p>
          <p class="signature">~ Dari dunia digital dengan cinta 💝</p>
        </div>
      </div>
    `;

    const card = resultDiv.querySelector('.message-card');
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "all 0.6s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 100);
  }, 2000);

  form.reset();
});

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".portfolio-item");

  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add("show");
              observer.unobserve(entry.target); 
          }
      });
  }, { threshold: 0.2 });

  items.forEach(item => observer.observe(item));
});

document.addEventListener("DOMContentLoaded", function () {
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add("show");
              observer.unobserve(entry.target); 
          }
      });
  }, { threshold: 0.2 });

  document.querySelectorAll(".about-image, .about-text").forEach(el => {
      observer.observe(el);
  });
});

document.addEventListener("DOMContentLoaded", function() {
  const inputs = document.querySelectorAll('input, textarea, select');
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    input.addEventListener('blur', function() {
      this.parentElement.classList.remove('focused');
    });
  });
});
