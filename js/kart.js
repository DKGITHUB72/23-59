// Paylaşılabilir sonuç kartı: kazanan oyuncunun kartını çizer, paylaşır ve kopyalar.
// Kart tek bir resimdir (canvas); ekranda görünen ile kaydedilen aynıdır.

import { AVATARLAR } from "./config.js";

const OYUN_ADRESI = "https://2359-game.vercel.app";
const DOSYA_ADI = "2359-sonucum.png";
const YAZI_TIPI = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

const EN = 1080;
const BOY = 900;

const YESIL = "#0f5b46";
const KIRMIZI = "#c62836";
const KREM = "#fffaf0";
const SARI = "#ffd166";
const KOYU = "#0b1230";
const ISIKLAR = [SARI, "#ff6b6b", "#7ad7f0", "#ffffff"];

// Her avatarın komik lakapları; hangisinin çıkacağını bitiş süresi belirler.
const LAKAPLAR = {
  "kardan-adam": ["Buzluktan Firari", "Havuç Burunlu Fedai", "Kaloriferden Kaçan"],
  geyik: ["Ehliyetsiz Kızak Şoförü", "Burnu Donmuş Kurye", "Trafikte Kalan Geyik"],
  penguen: ["Smokinli Kapı Görevlisi", "Paytak Halaybaşı", "Davetsiz Smokinli"],
  hindi: ["Fırından Kaçan Hindi", "Menüden Firari", "İç Pilav Mağduru"],
  "noel-baba": ["Bacada Sıkışan Dede", "Göbekli Kurye", "Hediyeyi Unutan Dede"],
  "noel-anne": ["Kurabiye Mafyası", "Terlikli Komutan", "Evin Gerçek Patronu"],
  elf: ["Mesaiye Kalan Elf", "Kurdele Cambazı", "Zam İsteyen Elf"],
  "cam-agaci": ["Fişi Çekilmiş Çam", "Süsü Dökülen Çam", "Kedinin Devirdiği Çam"],
};

function lakapSec(avatar, sure) {
  const lakaplar = LAKAPLAR[avatar] ?? ["Tombala Canavarı"];
  return lakaplar[Number(sure.replace(",", "")) % lakaplar.length];
}

/**
 * Kartı canvas'a çizer.
 * @param {HTMLCanvasElement} canvas
 * @param {Object} bilgi  { takmaAd, avatar, sure, cezaYazisi }; sure "42,37" biçiminde
 */
export function kartiCiz(canvas, { takmaAd, avatar, sure, cezaYazisi }) {
  canvas.width = EN; // Boyut verilince canvas da temizlenir.
  canvas.height = BOY;
  const c = canvas.getContext("2d");
  const emoji = AVATARLAR.find(({ id }) => id === avatar)?.emoji ?? "🎉";
  const lakap = lakapSec(avatar, sure);

  const yaz = (yazi, x, y, boyut, renk, { hiza = "center", en = 900 } = {}) => {
    c.font = `900 ${boyut}px ${YAZI_TIPI}`;
    c.textAlign = hiza;
    c.fillStyle = renk;
    c.fillText(yazi, x, y, en); // Uzun yazı sığmazsa daralır.
  };
  const kutu = (x, y, en, boy, kose, renk) => {
    c.fillStyle = renk;
    c.beginPath();
    c.roundRect(x, y, en, boy, kose);
    c.fill();
  };
  // Çizimi (x, y) noktasını merkez alarak eğik yapar.
  const egik = (x, y, derece, ciz) => {
    c.save();
    c.translate(x, y);
    c.rotate((derece * Math.PI) / 180);
    ciz();
    c.restore();
  };

  kutu(0, 0, EN, BOY, 0, YESIL);
  isiklariCiz(c);

  // Alttaki kar
  c.fillStyle = KREM;
  c.beginPath();
  c.ellipse(EN / 2, BOY + 60, 760, 170, 0, 0, Math.PI * 2);
  c.fill();

  // Yaka kartı: takma ad ve lakap
  egik(680, 285, 3, () => {
    kutu(-342, -152, 700, 330, 36, "rgb(0 0 0 / 25%)");
    kutu(-350, -165, 700, 330, 36, KREM);
    kutu(-350, -165, 700, 90, [36, 36, 0, 0], KIRMIZI);
    yaz("MERHABA, BEN", 0, -102, 48, KREM);
    yaz(takmaAd, 0, 30, 100, KOYU, { en: 630 });
    yaz(lakap, 0, 115, 54, KIRMIZI, { en: 630 });
  });
  egik(185, 300, -10, () => yaz(emoji, 0, 90, 250, KREM));

  yaz("2026'yı kovdum!", 60, 560, 82, SARI, { hiza: "left", en: 640 });
  yaz(`${sure} sn`, 60, 705, 140, KREM, { hiza: "left", en: 560 });
  yaz(cezaYazisi, 60, 765, 38, KREM, { hiza: "left", en: 560 });

  // Tekmeyi yiyip uçan 2026
  egik(690, 700, -25, () => yaz("👢", 0, 45, 130, KREM));
  egik(885, 610, 18, () => {
    kutu(-110, -110, 220, 220, 28, KREM);
    kutu(-110, -110, 220, 44, [28, 28, 0, 0], KIRMIZI);
    yaz("😵", 0, 30, 90, KOYU);
    yaz("2026", 0, 92, 58, KOYU);
  });

  yaz("Sen kaç saniyede kovarsın? 2359-game.vercel.app", EN / 2, 860, 38, KOYU);

  canvas.setAttribute(
    "aria-label",
    `${takmaAd}, ${lakap}: 2026'yı ${sure} saniyede kovdum!`,
  );
}

// Üstteki yılbaşı ışıkları: sarkan bir kablo ve renkli ampuller.
function isiklariCiz(c) {
  c.strokeStyle = KOYU;
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(0, 20);
  c.quadraticCurveTo(EN / 2, 110, EN, 20);
  c.stroke();
  for (let i = 0; i < 12; i += 1) {
    const t = (i + 0.5) / 12;
    c.fillStyle = ISIKLAR[i % ISIKLAR.length];
    c.beginPath();
    c.ellipse(EN * t, 20 + 180 * t * (1 - t) + 20, 13, 20, 0, 0, Math.PI * 2);
    c.fill();
  }
}

/**
 * Telefonda paylaşma menüsünü açar; tarayıcı desteklemiyorsa kartı indirir.
 * @returns {Promise<string>} butonda kısaca gösterilecek yazı; gerek yoksa boş
 */
export async function kartiPaylas(canvas) {
  const resim = await new Promise((bitti) => canvas.toBlob(bitti, "image/png"));
  const dosya = new File([resim], DOSYA_ADI, { type: "image/png" });

  if (navigator.canShare?.({ files: [dosya] })) {
    try {
      await navigator.share({ files: [dosya] });
      return "";
    } catch (hata) {
      if (hata.name === "AbortError") return ""; // Oyuncu menüyü kapattı.
      console.warn("Paylaşılamadı, indiriliyor:", hata);
    }
  }

  const link = document.createElement("a");
  link.href = URL.createObjectURL(resim);
  link.download = DOSYA_ADI;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  return "Kaydedildi!";
}

/** Sonucu mesaj olarak panoya kopyalar. */
export async function sonucuKopyala(sure) {
  try {
    await navigator.clipboard.writeText(
      `2026'yı ${sure} saniyede kovdum! 🎉 Sen kaç saniyede kovarsın? ${OYUN_ADRESI}`,
    );
    return "Kopyalandı!";
  } catch (hata) {
    console.warn("Kopyalanamadı:", hata);
    return "Kopyalanamadı";
  }
}
