const twilio = require('twilio');

function getClient(){
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  if(!sid || !token) return null;
  return twilio(sid, token);
}

async function sendWhatsApp(toNumber, message, mediaUrl){
  const from = process.env.TWILIO_WHATSAPP_FROM; // e.g. 'whatsapp:+1415...' 
  const client = getClient();
  if(!client) throw new Error('twilio_not_configured');
  const payload = { body: message, from, to: `whatsapp:${toNumber}` };
  if(mediaUrl) payload.mediaUrl = [mediaUrl];
  const m = await client.messages.create(payload);
  return m;
}

module.exports = { sendWhatsApp };
