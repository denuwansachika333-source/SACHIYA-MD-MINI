const { Client, LocalAuth } = require('whatsapp-web.js');

const client = new Client({
  authStrategy: new LocalAuth({ clientId: "sachiya-md-mini" }),
  puppeteer: { 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'] 
  },
  pairingCode: true
});

client.on('pairing-code', (code) => {
  console.log('=== SACHIYA MD MINI PAIR CODE ===');
  console.log(code);
});

client.on('ready', () => {
  console.log('SACHIYA MD MINI ONLINE! 😎');
});

client.on('message', async msg => {
  const text = msg.body.toLowerCase();

  if (text === '.menu') {
    msg.reply(`*🤖 SACHIYA MD MINI*\n\n.menu - Menu eka\n.ping - Alive da?\n.hi - Hello`);
  }
  else if (text === '.ping') {
    msg.reply('Pong! SACHIYA MD MINI online ✅');
  }
  else if (text === 'hi') {
    msg.reply('Ayubowan! Mama SACHIYA MD MINI 😎');
  }
});

client.initialize();

setTimeout(async () => {
  try {
    const code = await client.requestPairingCode('94784275851');
    console.log('PAIR CODE:', code);
  } catch(e) {
    console.log('Pair code error:', e.message);
  }
}, 5000);
