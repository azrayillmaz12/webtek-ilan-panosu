// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let yuklendi = false;
const ANAHTAR = "basvuracaklarim";
let liste = listeyiOku();   // başvuracağım ilanların id'leri, örn. [2, 7]

function listeyiOku() {
  try {
    const veri = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(veri) ? veri : [];   // boş, bozuk ya da elle [] yazılırsa güvenli
  } catch {
    return [];
  }
}

function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

    const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.textContent = liste.includes(ilan.id) ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}
// Alan seçimi ve arama kutusu birlikte çalışır.
function suz() {
  const alan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");
  return ilanlar.filter((ilan) =>
    (alan === "" || ilan.alan === alan) &&
    (aranan === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan))
  );
}

function guncelle() {
  if (!yuklendi) return;      // hata durumunu "bos" ile ezmemek için
  ciz(suz());
}
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;
  const id = Number(dugme.closest(".kart").dataset.id);   // dataset metindir → sayıya çevir
  liste = liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id];
  listeyiKaydet();
  sayaciGuncelle();
  guncelle();
});
$("#alan").addEventListener("change", guncelle);
$("#arama").addEventListener("input", guncelle);
async function baslat() {
      sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: başarısız yanıtta durum koduyla hata fırlat
    if (!yanit.ok) throw new Error("Sunucu hatası: " + yanit.status);

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: gövdeyi JSON olarak oku

        yuklendi = true;
    guncelle();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();