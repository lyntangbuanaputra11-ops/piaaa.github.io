const loading = document.getElementById("loading");
const intro = document.getElementById("intro");
const gallery = document.getElementById("gallery");
const letter = document.getElementById("letter");
const ending = document.getElementById("ending");

const typing = document.getElementById("typing");
const startBtn = document.getElementById("startBtn");
const nextPhoto = document.getElementById("nextPhoto");
const finish = document.getElementById("finish");

const photo = document.getElementById("photo");
const caption = document.getElementById("caption");

const music = document.getElementById("music");

const text = "Haii Pia. 🤍";

let i = 0;

const photos = [
  "images/foto1.jpg",
  "images/foto2.jpg",
  "images/foto3.jpg",
  "images/foto4.jpg",
  "images/foto5.jpg",
  "images/foto6.jpg",
  "images/foto7.jpg",
  "images/foto8.jpg",
  "images/foto9.jpg",
  "images/foto10.jpg"
];

const captions = [
  "Aku suka senyum ini.",
  "Semoga hari ini menjadi awal dari banyak kebahagiaan.",
  "Terima kasih sudah hadir.",
  "Kamu selalu cantik dengan caramu sendiri.",
  "Tetap jadi Pia yang aku kenal.",
  "Dunia terasa lebih indah saat kamu tersenyum.",
  "Aku bangga sama perempuan sekuat kamu.",
  "Semoga semua doa baik datang menghampirimu.",
  "Teruslah bahagia seperti biasanya.",
  "Selamat ulang tahun, Pia 🤍"
];

let current = 0;

setTimeout(() => {
  
  loading.classList.add("hide");
  intro.classList.remove("hide");
  
  type();
  
}, 3000);

function type() {
  
  if (i < text.length) {
    
    typing.innerHTML += text.charAt(i);
    
    i++;
    
    setTimeout(type, 120);
    
  }
  
}

startBtn.onclick = () => {
  
  intro.classList.add("hide");
  
  gallery.classList.remove("hide");
  
  music.play();
  
  showPhoto();
  
}

function showPhoto() {
  
  photo.src = photos[current];
  
  caption.innerHTML = captions[current];
  
}

nextPhoto.onclick = () => {
  
  current++;
  
  if (current >= photos.length) {
    
    gallery.classList.add("hide");
    
    letter.classList.remove("hide");
    
    typeLetter();
    
    return;
    
  }
  
  showPhoto();
  
}

const isiSurat = `

Selamat ulang tahun ya, Pia 💐🥳

Hari ini mungkin cuma satu tanggal di kalender, tapi buat orang-orang yang sayang sama kamu, hari ini adalah alasan untuk bersyukur karena dunia pernah memutuskan menghadirkan seseorang sebaik kamu.

Semoga di umur yang baru ini, setiap langkah yang kamu ambil membawa kamu lebih dekat dengan semua mimpi yang selama ini diam-diam kamu perjuangkan. Semoga semua air mata yang pernah jatuh berubah menjadi senyum yang lebih tulus, dan semua rasa lelah yang pernah kamu simpan dibalas dengan kebahagiaan yang bahkan belum sempat kamu bayangkan.

Aku harap kamu selalu dikelilingi oleh orang-orang yang benar-benar menghargai keberadaanmu. Orang yang tetap memilih tinggal, bukan hanya datang saat semuanya terasa mudah. Karena kamu pantas mendapatkan kasih sayang yang utuh, bukan yang setengah-setengah.

Kalau hidup nanti terasa berat, ingat ya... langit pun tidak selalu cerah. Kadang ia harus hujan dulu agar pelangi punya alasan untuk muncul. Begitu juga kamu. Semua luka yang pernah datang bukan untuk membuatmu hancur, melainkan untuk mengajarkan betapa kuatnya dirimu sampai hari ini.

Terima kasih karena sudah menjadi dirimu sendiri. Mungkin kamu nggak sadar, tapi caramu tersenyum, caramu bertahan, bahkan caramu menghadapi hari-hari yang sulit, bisa menjadi alasan seseorang ikut percaya kalau semuanya akan baik-baik saja.

Kamu tahu? Ada banyak bintang di langit, tapi bulan tetap punya caranya sendiri untuk bersinar. Begitu juga kamu. Di antara begitu banyak orang di dunia ini, kamu tetap menjadi satu-satunya tempat yang ingin selalu aku pulang. Kamu adalah tenang setelah lelah, rumah setelah perjalanan panjang, dan alasan kenapa aku percaya bahwa cinta bisa sesederhana saling menjaga.

Aku berharap tahun ini dipenuhi tawa yang lebih banyak daripada air mata, mimpi yang satu per satu tercapai, kesehatan yang selalu menyertai, dan hati yang selalu dipenuhi rasa syukur. Aku ingin melihat kamu terus tumbuh menjadi perempuan hebat tanpa pernah kehilangan senyum manismu yang selalu berhasil bikin hariku ikut cerah.

Terakhir, izinkan aku mengucapkan satu doa yang mungkin akan terus sama setiap tahunnya.

Semoga Tuhan memberikan umur yang panjang, kesehatan yang baik, rezeki yang melimpah, dan kebahagiaan yang tidak pernah habis untukmu. Dan semoga, jika Tuhan masih mengizinkan, aku masih bisa menjadi orang yang menemanimu merayakan ulang tahunmu di tahun-tahun berikutnya.

Selamat ulang tahun, cintaku.

Terima kasih sudah lahir. Terima kasih sudah memilih aku. Dan terima kasih sudah menjadi rumah paling indah yang pernah aku temukan.

I love you, today, tomorrow, and for as long as life allows me to.🤍

`;

const typingLetter = document.getElementById("typingLetter");

let x = 0;

function typeLetter() {
  
  if (x < isiSurat.length) {
    
    typingLetter.innerHTML += isiSurat.charAt(x);
    
    x++;
    
    setTimeout(typeLetter, 15);
    
  }
  
}

finish.onclick = () => {
  
  letter.classList.add("hide");
  
  ending.classList.remove("hide");
  
  confetti();
  
}

 function confetti() {
  
  for (let i = 0; i < 120; i++) {
    
    let love = document.createElement("div");
    
    love.innerHTML = "🤍";
    
    love.style.position = "fixed";
    love.style.left = Math.random() * 100 + "vw";
    love.style.top = "-20px";
    love.style.fontSize = (15 + Math.random() * 20) + "px";
    love.style.transition = "2s linear";
    
    document.body.appendChild(love);
    
    setTimeout(() => {
      love.style.top = "110vh";
    }, 100);
    
    setTimeout(() => {
      love.remove();
    }, 4500);
    
  }
  
}

const container = document.getElementById("star-container");

for (let i = 0; i < 80; i++) {
  
  const star = document.createElement("div");
  
  star.className = "star";
  star.innerHTML = "✦";
  
  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  star.style.fontSize = (Math.random() * 10 + 8) + "px";
  star.style.animationDelay = (Math.random() * 3) + "s";
  
  container.appendChild(star);
  
}

function bukaSurat() {
  
  document
    .querySelector(".surat")
    .classList.add("buka");
  
  
  document
    .getElementById("lagu")
    .play();
  
  
  let teks =
    "Selamat ulang tahun ya Pia 🤍 Semoga semua hal baik selalu datang ke kamu. Terima kasih sudah hadir dan menjadi bagian dari cerita ini.";
  
  
  let i = 0;
  
  
  function ketik() {
    
    if (i < teks.length) {
      
      document.getElementById("teks").innerHTML += teks.charAt(i);
      
      i++;
      
      setTimeout(ketik, 50);
      
    }
    
  }
  
  
  ketik();
  
}

function bukaSurat() {
  
  document
    .querySelector(".surat")
    .classList.add("buka");
  
  
  document
    .getElementById("lagu")
    .play();
  
}

function rahasia() {
  
  document
    .getElementById("rahasia")
    .classList.add("buka");
  
}