const nodemailer = require('nodemailer');

async function sendInvoiceEmail(toEmail, subject, text, attachmentPath){
  // For demo use ethereal
  const testAccount = await nodemailer.createTestAccount();
  const transporter = nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: { user: testAccount.user, pass: testAccount.pass }
  });
  const info = await transporter.sendMail({
    from: 'no-reply@nextgenit-erp.local',
    to: toEmail,
    subject,
    text,
    attachments: [{ path: attachmentPath }]
  });
  return nodemailer.getTestMessageUrl(info);
}

module.exports = { sendInvoiceEmail };
