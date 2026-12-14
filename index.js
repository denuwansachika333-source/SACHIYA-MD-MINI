const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require('@whiskeysockets/baileys');
const pino = require('pino');
const qrcode = require('qrcode-terminal');

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('session');
  const sock = makeWASocket({ logger: pino({level:'silent'}), printQRInTerminal: true, auth: state, browser: ['SACHIYA MD MINI','Chrome','1.0'] });
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', async (u) => {
    const { connection, lastDisconnect, qr } = u;
    if(qr) qrcode.generate(qr, {small:true});
    if(connection === 'close') {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      if(shouldReconnect) start();
    } else if(connection === 'open') {
      console.log('SACHIYA MD MINI CONNECTED!');
    }
  });
  sock.ev.on('messages.upsert', async ({messages}) => {
    const m = messages[0]; if(!m.message || m.key.fromMe) return;
    const text = m.message.conversation || m.message.extendedTextMessage?.text || '';
    const jid = m.key.remoteJid;
    if(text === '.menu' || text === '.help') {
      await sock.sendMessage(jid, { text: `*SACHIYA MD MINI* 🔥\n\n.menu - Menu\n.hi - Hi\n.sticker - Sticker\n.owner - Owner` });
    } else if(text === '.hi') {
      await sock.sendMessage(jid, { text: 'Hi! SACHIYA MD MINI වැඩ! 😎' });
    } else if(text === '.owner') {
      await sock.sendMessage(jid, { text: 'Owner: Sachiya ❤️' });
    }
  });
}
start();
