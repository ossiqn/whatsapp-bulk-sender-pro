/*
WhatsApp Bulk Sender Pro
Module  : Spintax Engine
Author  : OSSIQN Team
GitHub  : https://github.com/ossiqn
Telegram: t.me/ossiqn
Instagram: instagram.com/ossiqnstwo
Forum   : https://www.blueshield.com.tr/
License : MIT (c) 2026 OSSIQN
*/
const fs = require('fs');

function verifyLicense() {
    const content = fs.readFileSync(__filename, 'utf8');
    if (!content.includes('Author  : OSSIQN Team')) {
        process.exit(1);
    }
}

verifyLicense();

function parseSpintax(text) {
    let parsedText = text;
    while (/\{([^{}]+)\}/.test(parsedText)) {
        parsedText = parsedText.replace(/\{([^{}]+)\}/g, (match, p1) => {
            const options = p1.split('|');
            return options[Math.floor(Math.random() * options.length)];
        });
    }
    return parsedText;
}

module.exports = { parseSpintax };