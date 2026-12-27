// Giriş ekranı: takma ad ve avatar seçimi.

import { AVATARLAR, TAKMA_AD_SINIRI } from "./config.js";

/**
 * Giriş ekranını kurar. Sayfa açılışında bir kez çağrılır.
 * @param {HTMLElement} ekran     #ekran-giris
 * @param {Function} baslayinca   ({ takmaAd, avatar }) alır; avatar, config.js'deki id'dir
 */
export function girisiKur({ ekran, baslayinca }) {
  const form = ekran.querySelector(".giris-form");
  const adKutusu = ekran.querySelector("#takma-ad");
  const uyari = ekran.querySelector(".giris-uyari");

  adKutusu.maxLength = TAKMA_AD_SINIRI;
  ekran.querySelector(".avatarlar").replaceChildren(...AVATARLAR.map(avatarSecenegi));

  adKutusu.addEventListener("input", () => {
    uyari.textContent = "";
  });

  form.addEventListener("change", (olay) => {
    if (olay.target.name !== "avatar") return;
    uyari.textContent = "";
    adKutusu.blur(); // Telefonda klavyeyi kapatır.
  });

  // Hem "Başla" butonu hem klavyedeki Enter buraya gelir.
  form.addEventListener("submit", (olay) => {
    olay.preventDefault();

    // Bazı telefon klavyeleri maxLength'i aşabildiği için sınır burada da uygulanır.
    const takmaAd = [...adKutusu.value.trim()].slice(0, TAKMA_AD_SINIRI).join("").trim();
    if (!takmaAd) {
      uyari.textContent = "Önce takma adını yaz.";
      adKutusu.focus();
      return;
    }

    adKutusu.blur();
    const avatar = new FormData(form).get("avatar");
    if (!avatar) {
      uyari.textContent = "Bir de avatar seç.";
      return;
    }

    uyari.textContent = "";
    baslayinca({ takmaAd, avatar });
  });
}

function avatarSecenegi({ id, ad, emoji }) {
  const secim = document.createElement("input");
  secim.type = "radio";
  secim.name = "avatar";
  secim.value = id;
  secim.setAttribute("aria-label", ad);

  const resim = document.createElement("span");
  resim.className = "avatar-emoji";
  resim.setAttribute("aria-hidden", "true");
  resim.textContent = emoji;

  const kutu = document.createElement("label");
  kutu.className = "avatar";
  kutu.append(secim, resim);
  return kutu;
}
