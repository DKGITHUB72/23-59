// Motoru mini oyunlar hazır olmadan denemek için: adresin sonuna ?deneme ekle.
// Hazır oyunlar gerçekten oynanır, eksik olanların yerine iki butonlu sahte oyun gelir.

import { OYUN_SIRASI } from "./config.js";
import { turuBaslat } from "./engine.js";

export function denemeyiAc(oyunlar, ekranGoster) {
  const hepsi = { ...oyunlar };
  for (const { id } of OYUN_SIRASI) hepsi[id] ??= sahteOyun(id);

  turuBaslat({
    ekran: ekranGoster("ekran-oyun"),
    oyunlar: hepsi,
    bitince: (sonuc) => sonucuGoster(sonuc, () => denemeyiAc(oyunlar, ekranGoster), ekranGoster),
  });
}

function sahteOyun(id) {
  return {
    id,
    komut: `${id.toLocaleUpperCase("tr")}!`,
    ipucu: "Deneme oyunu",
    baslat({ container, difficulty, onWin, onLose }) {
      const zorluk = document.createElement("p");
      zorluk.textContent = `${id}, zorluk ${difficulty}`;
      const kutu = document.createElement("div");
      kutu.className = "deneme";
      kutu.append(zorluk, buton("Kazan", onWin), buton("Kaybet", onLose));
      container.append(kutu);
      return () => kutu.remove();
    },
  };
}

function sonucuGoster({ kazandi, toplamMs, cezaMs, calanCan }, tekrar, ekranGoster) {
  const saniye = (ms) => (ms / 1000).toFixed(1).replace(".", ",");
  const yazi = document.createElement("p");
  yazi.textContent =
    `${kazandi ? "Kazandın" : "Kaybettin"}: ${calanCan} çan, ` +
    `${saniye(toplamMs)} sn (${saniye(cezaMs)} sn ceza)`;

  const kutu = document.createElement("div");
  kutu.className = "deneme";
  kutu.append(
    yazi,
    buton("Tekrar", () => {
      kutu.remove();
      tekrar();
    }),
  );
  ekranGoster(kazandi ? "ekran-kazanma" : "ekran-kaybetme").append(kutu);
}

function buton(yazi, tiklaninca) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = yazi;
  b.addEventListener("click", tiklaninca);
  return b;
}
