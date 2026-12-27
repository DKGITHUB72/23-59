// Uygulamanın başlangıç dosyası: giriş → oyun → sonuç → sıralama → tekrar oyna.

import { denemeyiAc, eksikleriTamamla } from "./deneme.js";
import { turuBaslat } from "./engine.js";
import { girisiKur } from "./giris.js";
import { karakteriKur } from "./karakter.js";
import { siralamayiKur, skoruKaydet } from "./leaderboard.js";
import { sonucuGoster } from "./sonuc.js";

import durdur from "./games/durdur.js";
import kac from "./games/kac.js";
import kap from "./games/kap.js";
import kes from "./games/kes.js";
import kov from "./games/kov.js";
import yakala from "./games/yakala.js";

// Biten mini oyun buraya eklenir, ör. { yakala }.
const OYUNLAR = { yakala, kes, durdur, kov, kap, kac };

// { takmaAd, avatar }; skor sıralamaya bununla kaydedilir.
let oyuncu = null;

function ekranGoster(id) {
  for (const ekran of document.querySelectorAll(".ekran")) ekran.hidden = ekran.id !== id;
  return document.getElementById(id);
}

// Motor her çağrıda çan, süre ve cezayı sıfırdan başlatır; "Tekrar Oyna" da buraya gelir.
function turuOyna() {
  turuBaslat({
    ekran: ekranGoster("ekran-oyun"),
    oyunlar: eksikleriTamamla(OYUNLAR),
    bitince(sonuc) {
      sonucuGoster({ sonuc, oyuncu, ekranGoster, tekrarOyna: turuOyna, siralamayiGor });
      skoruKaydet({ oyuncu, sonuc }); // Yalnızca kazanılan turu kaydeder.
    },
  });
}

const siralamayiGor = siralamayiKur(ekranGoster);
karakteriKur(document.getElementById("ekran-oyun"));

if (new URLSearchParams(location.search).has("deneme")) {
  denemeyiAc(OYUNLAR, ekranGoster);
} else {
  girisiKur({
    ekran: document.getElementById("ekran-giris"),
    baslayinca(bilgi) {
      oyuncu = bilgi;
      turuOyna();
    },
  });
}
