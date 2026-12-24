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
