// Canlı sıralama: Supabase'e skor gönderir, ilk 3'ü kürsüde, kalanı listede gösterir.
// Supabase ile yalnızca bu dosya konuşur.

import { AVATARLAR } from "./config.js";
import { sureYaz } from "./sonuc.js";

// Supabase paneli > Project Settings > API Keys. Buraya yalnızca publishable (anon)
// anahtar yazılır. secret / service_role anahtarı ASLA yazılmaz.
const SUPABASE_URL = "https://tpzehlheulhwjdrazice.supabase.co";
const SUPABASE_ANAHTARI = "sb_publishable_CKTnUsZ0Pihm-PJtDM_sxA_dnvtcvQZ";

const KUTUPHANE = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/+esm";
const YENILEME_MS = 4000;
const ZAMAN_ASIMI_MS = 8000;
const GOSTERILEN_SKOR = 50;

/**
 * Sıralama ekranını ve giriş ekranındaki butonu bağlar. Sayfa açılışında bir kez çağrılır.
 * Adreste ?siralama varsa sıralamayı hemen açar.
 * @param {Function} ekranGoster  ekran id'si alır, o ekranı açar
 * @returns {Function} sıralamayı açan işlev
 */
export function siralamayiKur(ekranGoster) {
  const ekran = document.getElementById("ekran-siralama");
  let oncekiEkran = "ekran-giris";
  let acilis = 0;

  function siralamayiGor() {
    oncekiEkran = document.querySelector(".ekran:not([hidden])").id;
    ekranGoster(ekran.id);
    acilis += 1;
    yenile(acilis);
  }

  // Yeni istek ancak önceki bitince planlanır; yavaş internette istekler birikmez.
  async function yenile(buAcilis) {
    const acikMi = () => !ekran.hidden && buAcilis === acilis;
    const uyari = ekran.querySelector(".siralama-uyari");
    try {
      const skorlar = await skorlariCek();
      if (!acikMi()) return;
      skorlariCiz(ekran, skorlar);
      uyari.textContent = "";
    } catch (hata) {
      if (!acikMi()) return;
      console.warn("Sıralama alınamadı:", hata);
      uyari.textContent = "Sıralamaya ulaşılamıyor, yeniden deneniyor…";
    }
    setTimeout(() => {
      if (acikMi()) yenile(buAcilis);
    }, YENILEME_MS);
  }

  ekran.querySelector(".siralama-geri").addEventListener("click", () => ekranGoster(oncekiEkran));
  document.getElementById("siralama-ac").addEventListener("click", siralamayiGor);
  if (new URLSearchParams(location.search).has("siralama")) siralamayiGor();

  return siralamayiGor;
}

// Motor her tur için yeni bir sonuç nesnesi verir; aynı nesne ikinci kez gönderilmez.
const gonderilenler = new WeakSet();
let sonGonderilen = null;

/**
 * Kazanılan turun skorunu kaydeder ve durumu kazanma ekranına yazar. Hata fırlatmaz.
 * @param {Object} oyuncu  { takmaAd, avatar }
 * @param {Object} sonuc   motorun verdiği { kazandi, toplamMs, ... }
 */
export async function skoruKaydet({ oyuncu, sonuc }) {
  if (!oyuncu || !sonuc.kazandi || gonderilenler.has(sonuc)) return;
  gonderilenler.add(sonuc);
  sonGonderilen = sonuc;

  const durum = document.querySelector(".skor-durumu");
  // Önceki turun geç gelen cevabı yeni turun yazısını değiştirmesin.
  const yaz = (yazi) => {
    if (sonGonderilen === sonuc) durum.textContent = yazi;
  };

  yaz("Skorun kaydediliyor…");
  try {
    const supabase = await baglan();
    const { error } = await supabase
      .from("scores")
      .insert({
        nickname: oyuncu.takmaAd,
        avatar: oyuncu.avatar,
        duration_ms: sonuc.toplamMs,
      })
      .abortSignal(AbortSignal.timeout(ZAMAN_ASIMI_MS));
    if (error) throw error;
    yaz("Skorun sıralamada!");
  } catch (hata) {
    console.warn("Skor kaydedilemedi:", hata);
    yaz("Bağlantı sorunu: skorun kaydedilemedi.");
  }
}

async function skorlariCek() {
  const supabase = await baglan();
  const { data, error } = await supabase
    .from("scores")
    .select("nickname, avatar, duration_ms")
    .order("duration_ms", { ascending: true })
    .order("created_at", { ascending: true }) // Eşitlikte eski kayıt önde.
    .limit(GOSTERILEN_SKOR)
    .retry(false) // Zaten YENILEME_MS sonra yeniden deniyoruz; uyarı gecikmesin.
    .abortSignal(AbortSignal.timeout(ZAMAN_ASIMI_MS));
  if (error) throw error;
  return data;
}

let baglanti = null;

// Kütüphane ilk ihtiyaçta yüklenir; CDN açılmazsa oyun yine çalışır, sonra tekrar denenir.
function baglan() {
  baglanti ??= istemciyiYukle().catch((hata) => {
    baglanti = null;
    throw hata;
  });
  return baglanti;
}

async function istemciyiYukle() {
  if (!SUPABASE_URL || !SUPABASE_ANAHTARI) throw new Error("Supabase bilgileri henüz girilmedi.");
  const { createClient } = await import(KUTUPHANE);
  return createClient(SUPABASE_URL, SUPABASE_ANAHTARI, { auth: { persistSession: false } });
}

function skorlariCiz(ekran, skorlar) {
  ekran.querySelector(".siralama-bos").hidden = skorlar.length > 0;
  ekran.querySelector(".kursu").replaceChildren(...skorlar.slice(0, 3).map(skorSatiri));
  ekran.querySelector(".siralama-liste").replaceChildren(...skorlar.slice(3).map((s, i) => skorSatiri(s, i + 3)));
}

function skorSatiri({ nickname, avatar, duration_ms }, sira) {
  const satir = document.createElement("li");
  satir.append(
    yazi("skor-sira", `${sira + 1}.`),
    yazi("skor-avatar", AVATARLAR.find(({ id }) => id === avatar)?.emoji ?? "🎁"),
    yazi("skor-ad", nickname),
    yazi("skor-sure", `${sureYaz(duration_ms)} sn`),
  );
  return satir;
}

function yazi(sinif, metin) {
  const e = document.createElement("span");
  e.className = sinif;
  e.textContent = metin;
  return e;
}
