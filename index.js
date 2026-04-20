/*
WhatsApp Bulk Sender Pro
Module  : Main Entry Point
Author  : OSSIQN Team
GitHub  : https://github.com/ossiqn
Telegram: t.me/ossiqn
Instagram: instagram.com/ossiqnstwo
Forum   : https://www.blueshield.com.tr/
License : MIT (c) 2026 OSSIQN
*/
const fs = require('fs');
const path = require('path');
const express = require('express');
const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { logInfo, logSuccess, logError, logWarning, logDebug, printBanner } = require('./utils/logger');
const { parseSpintax } = require('./utils/spintax');

const app = express();
app.use(express.json());

const config = {
    apiPort: 3000,
    apiToken: "OSSIQN_SECRET_2026",
    minDelay: 12000,
    maxDelay: 35000,
    typingDelayMin: 3000,
    typingDelayMax: 8000,
    maxRetries: 3,
    proxy: "",
    targetNumbers: [
        "905320000000",
        "905330000000"
    ],
    messageTemplate: "{Merhaba|{Selam|Naber}|Iyi gunler}, size {ozel|harika|yeni} bir teklifimiz var! Lutfen sitemize goz atin: {link1|link2}",
    mediaPath: "",
    reportFile: "rapor.json"
};

function verifyLicense() {
    const content = fs.readFileSync(__filename, 'utf8');
    if (!content.includes('Author  : OSSIQN Team')) {
        process.exit(1);
    }
}

verifyLicense();

function loadReport() {
    if (fs.existsSync(config.reportFile)) {
        return JSON.parse(fs.readFileSync(config.reportFile, 'utf8'));
    }
    return { basarili: [], basarisiz: [] };
}

function saveReport(data) {
    fs.writeFileSync(config.reportFile, JSON.stringify(data, null, 4), 'utf8');
}

const reportData = loadReport();

function getRandomDelay(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatNumber(number) {
    const cleaned = number.replace(/\D/g, '');
    return `${cleaned}@c.us`;
}

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const puppeteerArgs = [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-accelerated-2d-canvas',
    '--no-first-run',
    '--no-zygote',
    '--disable-gpu'
];

if (config.proxy) {
    puppeteerArgs.push(`--proxy-server=${config.proxy}`);
}

const client = new Client({
    authStrategy: new LocalAuth({ dataPath: './.wwebjs_auth' }),
    puppeteer: {
        headless: true,
        args: puppeteerArgs
    }
});

client.on('qr', (qr) => {
    logWarning('Lutfen asagidaki QR kodu WhatsApp uygulamanizdan okutun:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    logSuccess('WhatsApp Web baglantisi basariyla kuruldu.');
    startApiServer();
    startBulkMessaging();
});

client.on('auth_failure', () => {
    logError('Kimlik dogrulama hatasi. Lutfen .wwebjs_auth klasorunu silip tekrar deneyin.');
    process.exit(1);
});

client.on('disconnected', (reason) => {
    logError(`WhatsApp baglantisi koptu. Sebep: ${reason}`);
    client.initialize();
});

async function simulateHumanBehavior(chatId) {
    logDebug(`Insan davranisi simule ediliyor: ${chatId}`);
    const chat = await client.getChatById(chatId);
    await chat.sendStateTyping();
    const typeDelay = getRandomDelay(config.typingDelayMin, config.typingDelayMax);
    await wait(typeDelay);
    await chat.clearState();
}

async function sendMessageWithRetry(chatId, messageToSend, retries = 0) {
    try {
        await simulateHumanBehavior(chatId);
        if (config.mediaPath && fs.existsSync(config.mediaPath)) {
            const media = MessageMedia.fromFilePath(config.mediaPath);
            await client.sendMessage(chatId, media, { caption: messageToSend });
        } else {
            await client.sendMessage(chatId, messageToSend);
        }
        return true;
    } catch (error) {
        if (retries < config.maxRetries) {
            logWarning(`Hata alindi, tekrar deneniyor (${retries + 1}/${config.maxRetries})...`);
            await wait(5000);
            return await sendMessageWithRetry(chatId, messageToSend, retries + 1);
        }
        throw error;
    }
}

async function processSingleNumber(rawNumber, messageTemplate) {
    const chatId = formatNumber(rawNumber);
    const messageToSend = parseSpintax(messageTemplate);
    try {
        const isRegistered = await client.isRegisteredUser(chatId);
        if (!isRegistered) {
            logError(`Numara WhatsApp kullanmiyor: ${rawNumber}`);
            if (!reportData.basarisiz.includes(rawNumber)) {
                reportData.basarisiz.push(rawNumber);
                saveReport(reportData);
            }
            return false;
        }
        const success = await sendMessageWithRetry(chatId, messageToSend);
        if (success) {
            logSuccess(`Mesaj basariyla iletildi: ${rawNumber}`);
            if (!reportData.basarili.includes(rawNumber)) {
                reportData.basarili.push(rawNumber);
                saveReport(reportData);
            }
            return true;
        }
    } catch (error) {
        logError(`Gonderim tamamen basarisiz: ${rawNumber} - Hata: ${error.message}`);
        if (!reportData.basarisiz.includes(rawNumber)) {
            reportData.basarisiz.push(rawNumber);
            saveReport(reportData);
        }
        return false;
    }
}

async function startBulkMessaging() {
    if (config.targetNumbers.length === 0) return;
    logInfo(`Toplam ${config.targetNumbers.length} numara otomatik isleme aliniyor...`);
    for (let i = 0; i < config.targetNumbers.length; i++) {
        const rawNumber = config.targetNumbers[i];
        if (reportData.basarili.includes(rawNumber)) {
            logWarning(`Bu numaraya zaten gonderilmis, atliyorum: ${rawNumber}`);
            continue;
        }
        logInfo(`Otomatik Islem: ${rawNumber} (${i + 1}/${config.targetNumbers.length})`);
        await processSingleNumber(rawNumber, config.messageTemplate);
        if (i < config.targetNumbers.length - 1) {
            const delay = getRandomDelay(config.minDelay, config.maxDelay);
            logWarning(`Anti-Ban beklemesi: ${Math.round(delay / 1000)} saniye...`);
            await wait(delay);
        }
    }
    logSuccess('Otomatik toplu gonderim listesi tamamlandi.');
}

function startApiServer() {
    app.post('/api/send', async (req, res) => {
        const { token, number, message } = req.body;
        if (token !== config.apiToken) {
            return res.status(401).json({ status: "error", message: "Gecersiz API Token" });
        }
        if (!number || !message) {
            return res.status(400).json({ status: "error", message: "Numara ve mesaj zorunludur" });
        }
        logInfo(`API uzerinden tetikleme alindi. Hedef: ${number}`);
        const result = await processSingleNumber(number, message);
        if (result) {
            res.json({ status: "success", message: "Mesaj gonderildi" });
        } else {
            res.status(500).json({ status: "error", message: "Mesaj gonderilemedi" });
        }
    });

    app.listen(config.apiPort, () => {
        logSuccess(`API Sunucusu http://localhost:${config.apiPort} uzerinde dinleniyor.`);
    });
}

printBanner();
logInfo('Sistem motoru baslatiliyor, guvenlik onlemleri aktif...');
client.initialize();