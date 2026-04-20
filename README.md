🚀 WhatsApp Bulk Sender Pro (Ultimate Edition)

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-green.svg)
![Build: Stable](https://img.shields.io/badge/Build-Stable-blue.svg)

A professional-grade, high-performance WhatsApp Web automation system designed for bulk messaging with advanced anti-ban algorithms and REST API support.

---

## 🌟 Key Features

| Feature | Description |
| :--- | :--- |
| **Advanced Anti-Ban** | Simulates human behavior with "typing..." status and randomized delays. |
| **Nested Spintax** | Supports complex variations like `{Hi\|{Hello\|Hey}}` for unique messages. |
| **Express.js API** | Integrated server to trigger messages via external web panels or CRMs. |
| **Smart Reporting** | Automatically logs results to `rapor.json` to prevent duplicate sends. |
| **Media Support** | Send images, documents, and files seamlessly with your messages. |
| **System Logs** | Real-time logging to both console and `system.log` for debugging. |

---

## 🛠 Installation

Follow these steps to set up the environment and start the engine:

```bash
# Clone the repository
git clone [https://github.com/ossiqn/whatsapp-bulk-sender-pro.git](https://github.com/ossiqn/whatsapp-bulk-sender-pro.git)

# Enter the directory
cd whatsapp-bulk-sender-pro

# Install dependencies
npm install
⚙️ Configuration
Manage all settings via the config object in index.js.

JavaScript
const config = {
    apiPort: 3000,
    apiToken: "OSSIQN_SECRET_2026",
    minDelay: 12000,
    maxDelay: 35000,
    targetNumbers: ["905320000000"],
    messageTemplate: "{Merhaba|Selam} bu bir test mesajidir.",
    mediaPath: "./resim.jpg" // Leave empty if not sending media
};
🚀 Usage
To fire up the system, run:

Bash
node index.js
Once the QR code appears, scan it with your WhatsApp mobile app to establish the connection.

🔌 API Integration
You can trigger messages from external systems using the following REST endpoint:

Bash
curl -X POST http://localhost:3000/api/send \
-H "Content-Type: application/json" \
-d '{
  "token": "OSSIQN_SECRET_2026",
  "number": "905320000000",
  "message": "This is a message sent via API"
}'
📡 Community & Support
Stay updated with the latest security news, tools, and scripts:

Telegram (Main): t.me/ossiqn

Telegram Archive: t.me/ossiqnarsiv

Security News: t.me/BlueShieldNews

Instagram: instagram.com/ossiqnstwo

Official Forum: www.blueshield.com.tr

Developed with ❤️ by OSSIQN Team
