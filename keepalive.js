const http = require('http');

const PORT = process.env.PORT || 3000;
const BOT_URL = `http://localhost:${PORT}`;

console.log('🔄 Keep Alive başlatıldı.');

// Her 20 saniyede bir ping
setInterval(() => {
    http.get(`${BOT_URL}/ping`, (res) => {
        console.log('🔄 Keep Alive Ping - ' + new Date().toISOString());
    }).on('error', (e) => {
        console.log('❌ Ping hatası:', e.message);
    });
}, 20000);

// Her dakika kalp atışı
setInterval(() => {
    console.log('💓 Kalp atışı - ' + new Date().toISOString());
}, 60000);