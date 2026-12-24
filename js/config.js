// Oyunun sabit ayarları. Dengeleme yaparken yalnızca bu dosya değişir.

export const SURE_LIMITI_MS = 5000;
export const CEZA_MS = 3000;
export const TOPLAM_LIMIT_MS = 90000;

// Oyunlar arasındaki nefes payı; toplam süreye sayılmaz.
export const GECIS_MS = 800;

const tur = (idler, zorluk) => idler.map((id) => ({ id, zorluk }));

const P0_OYUNLAR = ["yakala", "kes", "durdur", "kov"];
const TUM_OYUNLAR = [...P0_OYUNLAR, "kap", "kac"];

const TAM_SURUM = [...tur(TUM_OYUNLAR, 1), ...tur(TUM_OYUNLAR, 2)];
const B_PLANI = [...tur(P0_OYUNLAR, 1), ...tur(P0_OYUNLAR, 2), ...tur(P0_OYUNLAR, 2)];

// KAP! ve KAÇ! yetişmezse false yap: 6×2 yerine 4×3 oynanır.
const TUM_OYUNLAR_HAZIR = true;

// Herkes bu sabit sırayı oynar. Her eleman bir çan.
export const OYUN_SIRASI = TUM_OYUNLAR_HAZIR ? TAM_SURUM : B_PLANI;

export const TAKMA_AD_SINIRI = 12;

// Giriş ekranındaki sırayla. Sıralamaya id kaydedilir, bu yüzden id'ler sonradan değişmesin.
export const AVATARLAR = [
  { id: "kardan-adam", ad: "Kardan Adam", emoji: "⛄" },
  { id: "geyik", ad: "Geyik", emoji: "🦌" },
  { id: "penguen", ad: "Penguen", emoji: "🐧" },
  { id: "hindi", ad: "Hindi", emoji: "🦃" },
  { id: "noel-baba", ad: "Noel Baba", emoji: "🎅" },
  { id: "noel-anne", ad: "Noel Anne", emoji: "🤶" },
  { id: "elf", ad: "Elf", emoji: "🧝" },
  { id: "cam-agaci", ad: "Çam Ağacı", emoji: "🎄" },
];

// 2026'nın geçişlerde sırayla söylediği laflar. Geçiş çok kısa: en fazla 3-4 kelime.
export const LAFLAR = [
  "Bir ay daha kalsam?",
  "Çay soğudu ya!",
  "Taksitlerim bitmedi!",
  "Beş dakika daha!",
  "Montumu bulamadım!",
  "2027 de kimmiş?",
  "Daha yeni ısındım!",
  "Yolluk yapsaydınız!",
];
