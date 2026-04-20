/*
WhatsApp Bulk Sender Pro
Module  : Logger
Author  : OSSIQN Team
GitHub  : https://github.com/ossiqn
Telegram: t.me/ossiqn
Instagram: instagram.com/ossiqnstwo
Forum   : https://www.blueshield.com.tr/
License : MIT (c) 2026 OSSIQN
*/
const fs = require('fs');
const path = require('path');

function verifyLicense() {
    const content = fs.readFileSync(__filename, 'utf8');
    if (!content.includes('Author  : OSSIQN Team')) {
        process.exit(1);
    }
}

verifyLicense();

const logFile = path.join(__dirname, '../system.log');

const colors = {
    reset: "\x1b[0m",
    cyan: "\x1b[36m",
    green: "\x1b[32m",
    red: "\x1b[31m",
    yellow: "\x1b[33m",
    magenta: "\x1b[35m",
    blue: "\x1b[34m"
};

function getTime() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
}

function writeToFile(type, msg) {
    const cleanMsg = msg.replace(/\x1b\[[0-9;]*m/g, '');
    const line = `[${getTime()}] [${type}] ${cleanMsg}\n`;
    try {
        fs.appendFileSync(logFile, line, 'utf8');
    } catch (e) {
        
    }
}

function logInfo(msg) {
    console.log(`${colors.cyan}[+] [${getTime()}] ${colors.reset}${msg}`);
    writeToFile('INFO', msg);
}

function logSuccess(msg) {
    console.log(`${colors.green}[v] [${getTime()}] ${colors.reset}${msg}`);
    writeToFile('SUCCESS', msg);
}

function logError(msg) {
    console.log(`${colors.red}[!] [${getTime()}] ${colors.reset}${msg}`);
    writeToFile('ERROR', msg);
}

function logWarning(msg) {
    console.log(`${colors.yellow}[*] [${getTime()}] ${colors.reset}${msg}`);
    writeToFile('WARNING', msg);
}

function logDebug(msg) {
    console.log(`${colors.blue}[D] [${getTime()}] ${colors.reset}${msg}`);
    writeToFile('DEBUG', msg);
}

function printBanner() {
    const banner = `
==================================================
    WhatsApp Bulk Sender Pro - Ultimate Edition   
    Author   : OSSIQN Team                        
    GitHub   : https://github.com/ossiqn          
    Telegram : t.me/ossiqn                        
    Instagram: instagram.com/ossiqnstwo           
    Forum    : https://www.blueshield.com.tr/     
==================================================
`;
    console.log(`${colors.magenta}${banner}${colors.reset}`);
    writeToFile('SYSTEM', 'Sistem baslatildi.');
}

module.exports = { logInfo, logSuccess, logError, logWarning, logDebug, printBanner };