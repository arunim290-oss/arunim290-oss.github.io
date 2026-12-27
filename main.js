const partOne = document.getElementById("page1");
const partTwo = document.getElementById("page2");
const partThree = document.getElementById("page3");
const partCard = document.getElementById("flashPage");

function lanjut() {
  partOne.classList.add("hidden");
  partTwo.classList.remove("hidden");
}

function mulai() {
  partTwo.classList.add("hidden");
  partThree.classList.remove("hidden");
}

const DATA_KATA = [
  { 
    id: 1, 
    kata: "SPOT", 
    arti: "tempat",
    jenis: "noun",
    level: "B2",
    contoh: "We found a quiet spot near the lake to eat lunch.",
    artiContoh: "Kami menemukan tempat yang tenang di dekat danau untuk makan siang."
  },
  { 
    id: 2, 
    kata: "POTS",
    arti: "panci-panci",
    jenis: "noun",
    level: "B1",
    contoh: "She washed the dirty pots after dinner.",
    artiContoh: "Dia telah nencuci panci-panci kotor setelah makan malam."
  },
  { 
    id: 3, 
    kata: "POST",
    arti: "postingan",
    jenis: "noun",
    level: "B1",
    contoh: "Did you see her new post about the trip?",
    artiContoh: "Apakah kamu sudah melihat postingan terbarunya tentang perjalanan itu?"
  },
  { 
    id: 4,
    kata: "STOP",
    arti: "berhenti, menghentikan",
    jenis: "verb",
    level: "A1",
    contoh: "He stopped in front of the shop.",
    artiContoh: "Dia berhenti di depan toko."
  },
  { 
    id: 5, 
    kata: "TOPS",
    arti: "tutup botol/toples",
    jenis: "noun",
    level: "A2",
    contoh: "Please put the tops back on the jars so the spices stay fresh.",
    artiContoh: "Tolong"
  },
  { 
    id: 6, 
    kata: "OPTS",
    arti: "memilih, memutuskan",
    jenis: "verb (-s/es)",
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
  { 
    id: 8, 
    kata: "STAKE",
    arti: "taruhan",
    jenis: "noun",
    level: "B2",
    contoh: "The players raised the stake before the final round."
  },
  { 
    id: 9,
    kata: "STEAK",
    arti: "daging sapi atau ikan yang dipotong tipis.",
    jenis: "noun",
    level: "A2",
    contoh: "Shall we have steak for dinner?"
  },
  { 
    id: 10, 
    kata: "TAKES",
    arti: "mengambil",
    jenis: "verb (-s/es)",
    level: "B1",
    contoh: "She takes a notebook from her bag before class."
  },
  { 
    id: 11, 
    kata: "TEAKS",
    arti: "kayu-kayu jati",
    jenis: "noun (plural)",
    level: "C1",
    contoh: "Several old teaks stand along the road to Cepu."
  },
  
  { 
    id: 12, 
    kata: "ALERTING",
    arti: "peringatan",
    jenis: "verb (-ing)",
    level: "C2",
    contoh: "Early alerting is crucial when heavy rain raises the risk of flooding."
  },
  { 
    id: 13, 
    kata: "ALTERING",
    arti: "mengubah, memodifikasi (biasanya hanya sedikit perubahan yg terjadi)",
    jenis: "verb (-ing)",
    level: "B2",
    contoh: "She is altering her wedding dress before the ceremony."
  },
  { 
    id: 14, 
    kata: "INTEGRAL",
    arti: "sangat penting sebagai bagian yg tak terpisahkan",
    jenis: "adjective",
    level: "C1",
    contoh: "He's an integral part of the team and we can't do without him."
  },
  { 
    id: 15,
    kata: "RELATING",
    arti: "berhubungan",
    jenis: "verb (-ing)",
    level: "C2",
    contoh: "The report covers issues relating to local transport."
  },
  { 
    id: 16, 
    kata: "TRIANGLE",
    arti: "segitiga",
    jenis: "noun",
    level: "B2",
    contoh: "It was kind of a perfect triangle."
  },
  { 
    id: 17,
    kata: "TANGLIER",
    arti: "lebih kusut, lebih rumit",
    jenis: "adjective (comparative)",
    level: "C1",
    contoh: "After sleeping on the bus, my hair felt even tanglier than before"
  },

  { 
    id: 18,
    kata: "EARS",
    arti: "dua telinga",
    jenis: "noun (plural)",
    level: "A1",
    contoh: "Covers your ears if the music is too loud."
  },
  { 
    id: 19, 
    kata: "ERAS",
    arti: "era-era, masa-masa, zaman-zaman",
    jenis: "noun (plural)",
    level: "B2",
    contoh: "The museum displays traditional clothing from different eras of Javanese history."
  },
  { 
    id: 20, 
    kata: "SEAR",
    arti: "menghanguskan, membakar permukaan dengan panas tinggi (umumnya dalam memasak daging)",
    jenis: "verb",
    level: "B2",
    contoh: "Sear the steak for two minutes on each side until a dark crust forms."
  },
  { 
    id: 21, 
    kata: "SERA",
    arti: "beberapa serum, serum-serum",
    jenis: "noun (plural)",
    level: "C1",
    contoh: "Antibodies to the virus were commonly detected in sera collected from patients in the region."
  },
  { 
    id: 22, 
    kata: "ARSE",
    arti: "pantat, bokong",
    jenis: "noun",
    level: "C1",
    contoh: "I sat on the cold stone bench and now my arse is freezing."
  },
  
  { 
    id: 23, 
    kata: "ASTER",
    arti: "Aster, bunga Aster",
    jenis: "noun",
    level: "C1",
    contoh: "Aster attracts bees and butterflies in late autumn."
  },
  { 
    id: 24, 
    kata: "RATES",
    arti: "tingkat, laju, kecepatan",
    jenis: "noun",
    level: "B2",
    contoh: "Crime rates have declined in recent years."
  },
  { 
    id: 25, 
    kata: "STARE",
    arti: "Menatap seseorang dengan mata melotot",
    jenis: "verb",
    level: "B2",
    contoh: "Don't stare at people, it's considered rude."
  },
  { 
    id: 26,
    kata: "TASER",
    arti: "pistol kejut listrik",
    jenis: "noun",
    level: "C1",
    contoh: "The security officer carried a taser on his utility belt as a non lethal alternative to a firearm."
  },
  { 
    id: 27,  
    kata: "TEARS",
    arti: "air mata",
    jenis: "noun (plural)",
    level: "B1",
    contoh: "Why do arguments with you always reduce me to tears."
  },
  { 
    id: 28, 
    kata: "RESAT",
    arti: "mengikuti ujian ulang (remidial)",
    jenis: "verb (V3)",
    level: "B1",
    contoh: "He resat the exam in August"
  }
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
  tertebakGrupIni.length = 0;
  tebakanGrupIni = 0;
  render();
}

const KUNCI_STORAGE = "anagram_inggris_v1";
const dataTersimpan = JSON.parse(localStorage.getItem(KUNCI_STORAGE) || "{}");

const indeksDipilih = [];
const sudahDitebak = Array.isArray(dataTersimpan.sudahDitebak)
  ? dataTersimpan.sudahDitebak
  : [];
const tertebakGrupIni = [];

const elTertebak = document.querySelector("#daftar-tertebak");
const elJawaban = document.querySelector("#kolom-jawaban");
const elHuruf = document.querySelector("#tombol-huruf");
const btnHapus = document.querySelector("#btn-hapus");
const btnCek = document.querySelector("#btn-cek");
const btnGanti = document.getElementById("gantiKata");
const resetBtn = document.getElementById("btnReset");

// PERBAIKI LAGI!!!!
const popup = document.querySelector("#popup");
const judulPopup = document.getElementById("judul")
const popupKata = document.querySelector("#kata");
const levelKata = document.getElementById("level");
const jenisKata = document.getElementById("jenis");
const artiKata = document.querySelector("#arti");
const contohKata = document.getElementById("contoh");
const popupSudahDitebak = document.getElementById("kataPernahDitebak");
const infoSudahDitebak = document.getElementById("infoKataYgSdhDitebak");

const salahTebak = document.getElementById("pesanSalah");

let totalPoin = Number(dataTersimpan.totalPoin) || 0;
let tebakanGrupIni = 0;

function simpanProgress() {
  localStorage.setItem(
    KUNCI_STORAGE,
    JSON.stringify({
      sudahDitebak,
      totalPoin
    })
  );
}

function resetProgress() {
  const yakin = confirm("Hapus semua poin, riwayat kata, dan flashcard?");
  if (!yakin) return;
  
  localStorage.removeItem(KUNCI_STORAGE);
  sudahDitebak.length = 0;
  tertebakGrupIni.length = 0;
  indeksDipilih.length = 0;
  totalPoin = 0;
  tebakanGrupIni = 0;
  render();
  renderFlashcards();
}

resetBtn.addEventListener("click", resetProgress);

const elPoin = document.querySelector("#nilai-poin");
const elFlashcard = document.querySelector("#jumlah-flashcard");
const hurufGrup = DATA_KATA[acakIndex].kata.split("").sort().join("");
const kataDiGrup = DATA_KATA.filter(
  (item) => item.kata.split("").sort().join("") === hurufGrup
);
const terjawabDiGrup = kataDiGrup.filter((item) => 
  sudahDitebak.includes(item.kata)
).length;

function render() {
  
  elPoin.textContent = totalPoin;
  elFlashcard.textContent = sudahDitebak.length;

  elTertebak.innerHTML = "";
  tertebakGrupIni.forEach((kata) => {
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
      salahTebak.classList.add("hidden");
      elJawaban.classList.remove("kolom-salah");
      indeksDipilih.push(indeks);
      render();
    });
    elHuruf.appendChild(btn);
  });
  
  btnHapus.disabled = indeksDipilih.length === 0;
  btnCek.disabled = indeksDipilih.length !== daftarAcak.length;
  btnGanti.disabled = tebakanGrupIni < 2 && terjawabDiGrup < kataDiGrup.length;
}

// PERBAIKI LAGI!!
function tampilkanPopup(judul, kosaKata, level, jenis, wordMeaning, sentExamp) {
  judulPopup.textContent = judul;
  popupKata.textContent = kosaKata;
  levelKata.textContent = level || "Belum tersedia";
  jenisKata.textContent = jenis;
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
  partThree.classList.add("hidden");
  partCard.classList.remove("hidden");
}

function kembali() {
  partThree.classList.remove("hidden");
  partCard.classList.add("hidden");
}

btnCek.addEventListener("click", () => {
  const tebakan = indeksDipilih.map((i) => daftarAcak[i]).join("");
  const ditemukan = DATA_KATA.find((item) => item.kata === tebakan);
  
  if (ditemukan && sudahDitebak.includes(tebakan)) {
    salahTebak.classList.add("hidden");
    infoSudahDitebak.textContent = `Kata ${tebakan} sudah pernah kamu tebak sebelumnya.`;
    popupSudahDitebak.showModal();
  } else if (ditemukan) {
    salahTebak.classList.add("hidden");
    totalPoin += 3;
    sudahDitebak.push(tebakan);
    tertebakGrupIni.push(tebakan);
    tebakanGrupIni += 1;
    simpanProgress();
    tampilkanPopup(
      `Kata Baru!`,
      `${ditemukan.kata}`,
      `${ditemukan.level}`,
      `${ditemukan.jenis}`,
      `${ditemukan.arti}`,
      `${ditemukan.contoh }`
      // HARUS DIPERBAIKI LAGI!!!
    );
  } else {
    salahTebak.classList.remove("hidden");
    elJawaban.classList.remove("kolom-salah");
    void elJawaban.offsetWidth;
    elJawaban.classList.add("kolom-salah");
  }
  
  indeksDipilih.length = 0;
  render();
});

document.querySelectorAll(".popup-tutup").forEach((tombol) => {
  tombol.addEventListener("click", () => {
    tombol.closest("dialog").close();
  });
});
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
