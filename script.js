// Menü bağlantıları
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const hedefId = this.getAttribute('href');

        if (hedefId === "#") return;

        const hedef = document.querySelector(hedefId);

        if (hedef) {
            e.preventDefault();

            hedef.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// RANDEVU FORMU - WHATSAPP

const form = document.querySelector(".appointment-form");

const whatsappNumarasi = "905442473796";

form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Formdaki bilgileri alıyoruz
    const ad = form.querySelector('input[type="text"]').value;
    const telefon = form.querySelector('input[type="tel"]').value;
    const hizmet = form.querySelector("select").value;
    const tarih = form.querySelector('input[type="date"]').value;
    const mesaj = form.querySelector("textarea").value;

    // WhatsApp'a gönderilecek mesaj
    const whatsappMesaji =
`Merhaba! LUMI üzerinden yeni bir randevu talebi var.

👤 Ad: ${ad}
📞 Telefon: ${telefon}
✂️ Hizmet: ${hizmet}
📅 Tarih: ${tarih}
💬 İstek: ${mesaj}`;

    // WhatsApp bağlantısını oluştur
    const whatsappLink =
        `https://wa.me/${whatsappNumarasi}?text=${encodeURIComponent(whatsappMesaji)}`;

    // WhatsApp'ı aç
    window.open(whatsappLink, "_blank");

    // Formu temizle
    form.reset();
});