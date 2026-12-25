// YAKALA! Yukarıdan düşen yıldızları sepetle topla.
// Hedefe ulaşan kazanır; süre dolarsa kaybetmeyi motor bildirir.

const HEDEF = 3;

// Yıldızların sırayla düştüğü yerler (alan genişliğinin oranı). Herkes aynı sırayı görür.
const YERLER = [0.2, 0.7, 0.4, 0.85, 0.1];

// Düşüş hızı: saniyede oyun alanı boyunun kaç katı. İkinci gelişte daha hızlı.
const HIZLAR = { 1: 0.7, 2: 1 };

export default {
    id: "yakala",
    komut: "YAKALA!",
    ipucu: "Süsleri sepete topla",
    baslat({ container, difficulty, onWin }) {
    const sepet = document.createElement("div");
    sepet.textContent = "🧺";
    sepet.style.position = "absolute";
    sepet.style.bottom = "8px";
    sepet.style.left = "50%";
    sepet.style.transform = "translateX(-50%)";
    sepet.style.fontSize = "80px";

    const sus = document.createElement("div");
    sus.textContent = "⭐";
    sus.style.position = "absolute";
    sus.style.fontSize = "40px";

    const puanYazi = document.createElement("div");
    puanYazi.style.fontSize = "28px";
    puanYazi.textContent = `⭐ 0/${HEDEF}`;

    container.append(puanYazi, sepet, sus);

    const susHizi = container.clientHeight * HIZLAR[difficulty];
    let sepetX = container.clientWidth / 2;
    let puan = 0;
    let sira = 0;
    let susX = 0;
    let susY = 0;
    let kare = 0;
    let oncekiAn = performance.now();

    // Sepeti parmağın olduğu yere taşır.
    function sepetiTasi(olay) {
        const kutu = container.getBoundingClientRect();
        sepetX = olay.clientX - kutu.left;
        sepet.style.left = sepetX + "px";
    }

    // Yıldızı sıradaki yerden yeniden düşürür.
    function yeniSus() {
        susX = container.clientWidth * YERLER[sira % YERLER.length];
        susY = 0;
        sus.style.left = susX + "px";
        sira += 1;
    }

    function dongu(an) {
        const gecen = (an - oncekiAn) / 1000;
        oncekiAn = an;

        susY += susHizi * gecen;
        sus.style.top = susY + "px";

      // Yıldız 40px, bu yüzden ortası susX + 20.
        const yukseklikTamam = susY + 40 >= container.clientHeight - 80;
        const hizaTamam = Math.abs(sepetX - (susX + 20)) < 50;

        if (yukseklikTamam && hizaTamam) {
            puan += 1;
        puanYazi.textContent = `⭐ ${puan}/${HEDEF}`;
        if (puan === HEDEF) {
            onWin();
            return;
        }
        yeniSus();
        } else if (susY > container.clientHeight) {
        yeniSus();
        }

        kare = requestAnimationFrame(dongu);
    }

    container.addEventListener("pointerdown", sepetiTasi);
    container.addEventListener("pointermove", sepetiTasi);
    yeniSus();
    kare = requestAnimationFrame(dongu);

    return function cleanup() {
        cancelAnimationFrame(kare);
        container.removeEventListener("pointerdown", sepetiTasi);
        container.removeEventListener("pointermove", sepetiTasi);
        puanYazi.remove();
        sepet.remove();
        sus.remove();
    };
    },
};