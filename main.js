const partOne = document.getElementById("page1");
const partTwo = document.getElementById("page2");
const partThree = document.getElementById("page3");
const partCard = document.getElementById("flashPage");

function lanjut() {
  partOne.style.display = "none";
  partTwo.style.display = "block";
}

function mulai() {
  partTwo.style.display = "none";
  partThree.style.display = "block";
}

const DATA_KATA = [
  { 
    id: 1, 
    kata: "SPOT", 
    arti: "tempat",
    jenis: "noun",
    level: "B2",
    contoh: "We found a quiet spot near the lake to eat lunch."
  },
  { 
    id: 2, 
    kata: "POTS",
    arti: "panci-panci",
    jenis: "noun",
    level: "B1",
    contoh: "She washed the dirty pots after dinner."
  },
  { 
    id: 3, 
    kata: "POST",
    arti: "postingan",
    jenis: "noun",
    level: "B1",
    contoh: "Did you see her new post about the trip?"
  },
  { 
    id: 4,
    kata: "STOP",
    arti: "berhenti, menghentikan",
    jenis: "verb",
    level: "A1",
    contoh: "He stopped in front of the shop"
  },
  { 
    id: 5, 
    kata: "TOPS",
    arti: "tutup botol/toples",
    jenis: "noun",
    level: "A2",
    contoh: "Please put the tops back on the jars so the spices stay fresh."
  },
  { 
    id: 6, 
    kata: "OPTS",
    arti: "memilih, memutuskan",
    jenis: "verb (s/es)",
    level: "C1",
    contoh: "She always opts for iced tea instead of coffee."
  },
  
  { 
    id: 7, 
    kata: "SKATE",
    arti: "berseluncur dengan sepatu di atas salju, berseluncur dengan skateboad",
    jenis: "verb",
    level: "B1",
    contoh: "We skate at the park every Sunday."
  },
  { id: 9, kata: "STAKE" },
  { id: 10, kata: "STEAK" },
  { id: 11, kata: "TAKES" },
  { id: 12, kata: "TEAKS" },
  { id: 13, kata: "KETAS" },
  
  { id: 14, kata: "ALERTING" },
  { id: 15, kata: "ALTERING" },
  { id: 16, kata: "INTEGRAL" },
  { id: 17, kata: "RELATING" },
  { id: 18, kata: "TRIANGLE" },
  { id: 19, kata: "TANGLIER" },
  { id: 20, kata: "TERAGLIN" },
  
  { id: 21, kata: "ARES" },
  { id: 22, kata: "EARS" },
  { id: 23, kata: "ERAS" },
  { id: 24, kata: "SEAR" },
  { id: 25, kata: "RASE" },
  { id: 26, kata: "SERA" },
  { id: 27, kata: "ARSE" },
  
  { id: 28, kata: "ASTER" },
  { id: 29, kata: "RATES" },
  { id: 30, kata: "STARE" },
  { id: 31, kata: "TASER" },
  { id: 32, kata: "TEARS" },
  { id: 33, kata: "RESAT" },
  { id: 34, kata: "TARES" },
  { id: 35, kata: "ARETS" },
  { id: 36, kata: "EARST" },
  { id: 37, kata: "REAST" },
  { id: 38, kata: "STEAR" },
  { id: 39, kata: "STRAE" },
  { id: 40, kata: "TERAS" }
];

function acakHuruf(kata) {
  return kata.split("").sort (() => Math.random() - 0.5);
}

let acakIndex = Math.floor(Math.random() * DATA_KATA.length);
let daftarAcak = acakHuruf(DATA_KATA[acakIndex].kata);

function gantiHuruf() {
  const hurufLama = DATA_KATA[acakIndex].kata.split("").sort().join("");
  let indexBaru = Math.floor(Math.random() * DATA_KATA.length);
  
  while (DATA_KATA[indexBaru].kata.split("").sort().join("") === hurufLama) {
    indexBaru = Math.floor(Math.random() * DATA_KATA.length);
  }
  
  acakIndex = indexBaru;
  daftarAcak = acakHuruf(DATA_KATA[acakIndex].kata);
  indeksDipilih.length = 0;
  tebakanGrupIni = 0;
  render();
}

const indeksDipilih = [];
const sudahDitebak = [];

const elTertebak = document.querySelector("#daftar-tertebak");
const elJawaban = document.querySelector("#kolom-jawaban");
const elHuruf = document.querySelector("#tombol-huruf");
const btnHapus = document.querySelector("#btn-hapus");
const btnCek = document.querySelector("#btn-cek");
const btnGanti = document.getElementById("gantiKata");

// PERBAIKI LAGI!!!!
const popup = document.querySelector("#popup");
const judulPopup = document.getElementById("judul")
const popupKata = document.querySelector("#kata");
const levelKata = document.getElementById("level");
const artiKata = document.querySelector("#arti");
const contohKata = document.getElementById("contoh");

let totalPoin = 0;
let tebakanGrupIni = 0;

const elPoin = document.querySelector("#nilai-poin");
const elFlashcard = document.querySelector("#jumlah-flashcard");


function render() {
  
  elPoin.textContent = totalPoin;
  elFlashcard.textContent = sudahDitebak.length;

  elTertebak.innerHTML = "";
  sudahDitebak.forEach((kata) => {
    const span = document.createElement("span");
    span.className = "badge";
    span.textContent = kata;
    elTertebak.appendChild(span);
  });
  
  elJawaban.textContent = indeksDipilih.map((i) => daftarAcak[i]).join("");
  
  elHuruf.innerHTML = "";
  daftarAcak.forEach((huruf, indeks) => {
    const btn = document.createElement("button");
    btn.className = "huruf";
    btn.textContent = huruf;
    btn.disabled = indeksDipilih.includes(indeks);
    btn.addEventListener("click", () => {
      indeksDipilih.push(indeks);
      render();
    });
    elHuruf.appendChild(btn);
  });
  
  btnHapus.disabled = indeksDipilih.length === 0;
  btnCek.disabled = indeksDipilih.length !== daftarAcak.length;
  btnGanti.disabled = tebakanGrupIni < 2;
}

// PERBAIKI LAGI!!
function tampilkanPopup(judul, kosaKata, level, wordMeaning, sentExamp) {
  judulPopup.textContent = judul;
  popupKata.textContent = kosaKata;
  levelKata.textContent = level || "Belum tersedia";
  artiKata.textContent = wordMeaning || "Belum tersedia";
  contohKata.textContent = sentExamp || "Belum tersedia";
  popup.showModal();
}

btnHapus.addEventListener("click", () => {
  indeksDipilih.pop();
  render();
});

btnGanti.addEventListener("click", gantiHuruf);

function keFlashPage() {
  renderFlashcards();
  partThree.style.display = "none";
  partCard.style.display = "block";
}

btnCek.addEventListener("click", () => {
  const tebakan = indeksDipilih.map((i) => daftarAcak[i]).join("");
  const ditemukan = DATA_KATA.find((item) => item.kata === tebakan);
  
  if (ditemukan && sudahDitebak.includes(tebakan)) {
    tampilkanPopup(
      `Tidak Masalah!`,
      `Kata ${tebakan} sudah ditebak!`, 
      "", "", ""
    );
  } else if (ditemukan) {
    totalPoin += 3;
    sudahDitebak.push(tebakan);
    tebakanGrupIni += 1;
    tampilkanPopup(
      `Kata Baru!`,
      `${ditemukan.kata}`,
      `${ditemukan.level}`,
      `Arti: ${ditemukan.arti}`,
      `Contoh: ${ditemukan.contoh }`
      // HARUS DIPERBAIKI LAGI!!!
    );
  } else {
    tampilkanPopup(
      "Maaf", 
      `Kata ${tebakan} tidak pernah ada`, 
      "Jangan berkecil hati, silahkan mencoba lagi 🤗", "", ""
    );
  }
  
  indeksDipilih.length = 0;
  render();
});

document.querySelector("#popup-tutup").addEventListener("click", () => popup.close());
render();

const templateKartu = document.querySelector("#template-flashcard");
const wadahKartu = document.querySelector("#wadahFlashCard");

function renderFlashcards() {
  wadahKartu.innerHTML = "";
  
  sudahDitebak.forEach((teksKata) => {
    const data = DATA_KATA.find((item) => item.kata === teksKata);
    if (!data) return;
    
    const kartu = templateKartu.content.cloneNode(true);
    kartu.querySelector(".kata-ada").textContent = data.kata;
    kartu.querySelector(".jenis-kata").textContent = data.jenis || "";
    kartu.querySelector(".level-kata").textContent = data.level ? `${data.level}`: "";
    kartu.querySelector(".arti-kata").textContent = data.arti || `Arti belum ditambahkan`;
    kartu.querySelector(".contoh-kalimat").textContent = data.contoh ? `${data.contoh}`: "";
    
    wadahKartu.appendChild(kartu);
  });
}