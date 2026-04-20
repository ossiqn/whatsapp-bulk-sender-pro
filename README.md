# WhatsApp Bulk Sender Pro (Ultimate Edition)

WhatsApp Web otomasyonunu API destegi ve gelismis anti-ban algoritmalariyla birlestiren, profesyonel kullanim icin tasarlanmis ust duzey toplu mesaj gonderim sistemidir.

## Ozellikler

* **Gelismiş Anti-Ban Sistemi:** Mesaj gonderimi oncesi "yaziyor..." durumu simule edilir ve rastgele gecikmelerle WhatsApp algoritmalari asilir.
* **Nested Spintax:** `{Merhaba|{Selam|Naber}}` gibi ic ice gecebilen mesaj varyasyonlari ile her kullaniciya tamamen benzersiz mesajlar iletilir.
* **Express.js API:** Botu dis dunya ile konusturabilir, kendi web panelinize veya CRM sisteminize entegre edebilirsiniz.
* **JSON Raporlama:** Gonderilen ve gonderilemeyen numaralar otomatik olarak `rapor.json` dosyasina islenir, boylece mükerrer gonderim engellenir.
* **Medya Destegi:** Resim ve dosya gonderimi ile mesajlarinizi zenginlestirebilirsiniz.
* **Sistem Loglari:** Tum surecler anlik olarak hem konsola hem de `system.log` dosyasina kaydedilir.

## Kurulum

Sistemi calistirmak icin asagidaki adimlari takip edin:

\`\`\`bash
git clone https://github.com/ossiqn/whatsapp-bulk-sender-pro.git
cd whatsapp-bulk-sender-pro
npm install
\`\`\`

## Yapilandirma

`index.js` dosyasi icindeki `config` objesi uzerinden tum ayarlari yonetebilirsiniz:

\`\`\`javascript
const config = {
    apiPort: 3000,
    apiToken: "OSSIQN_SECRET_2026",
    minDelay: 12000,
    maxDelay: 35000,
    targetNumbers: ["905320000000"],
    messageTemplate: "{Merhaba|Selam} bu bir test mesajidir.",
    mediaPath: "./resim.jpg"
};
\`\`\`

## Kullanim

Botu baslatmak icin:

\`\`\`bash
node index.js
\`\`\`

Ekrana gelen QR kodu WhatsApp uygulamanizdan okutmaniz yeterlidir.

## API Entegrasyonu

Harici sistemlerden mesaj tetiklemek icin asagidaki endpoint'i kullanabilirsiniz:

\`\`\`bash
curl -X POST http://localhost:3000/api/send \
-H "Content-Type: application/json" \
-d '{"token": "OSSIQN_SECRET_2026", "number": "905320000000", "message": "API Mesaji"}'
\`\`\`

## Iletisim ve Destek

Projelerimizi takip etmek ve destek almak icin:

* **Telegram:** [t.me/ossiqn](https://t.me/ossiqn)
* **Instagram:** [instagram.com/ossiqnstwo](https://instagram.com/ossiqnstwo)
* **Forum:** [www.blueshield.com.tr](https://www.blueshield.com.tr/)

---
**Developed by OSSIQN Team**
