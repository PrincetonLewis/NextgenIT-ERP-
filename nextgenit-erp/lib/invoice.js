const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function generateInvoice(order, items){
  const doc = new PDFDocument();
  const invoicesDir = path.join(__dirname, '..', 'invoices');
  if(!fs.existsSync(invoicesDir)) fs.mkdirSync(invoicesDir);
  const invoiceId = order._id || order.id || Date.now();
  const filename = `invoice-order-${invoiceId}.pdf`;
  const full = path.join(invoicesDir, filename);
  const stream = fs.createWriteStream(full);
  doc.pipe(stream);
  doc.fontSize(20).text('NextgenIT ERP Invoice', { align: 'center' });
  doc.moveDown();
  doc.text(`Order: ${invoiceId}`);
  doc.text(`Date: ${new Date(order.created_at).toLocaleString()}`);
  doc.moveDown();
  items.forEach(it=>{
    doc.text(`${it.name} x ${it.qty} @ ${it.price/100} = ${(it.qty*it.price)/100}`);
  });
  doc.moveDown();
  doc.text(`Total: ${order.total/100} ${order.currency}`);
  doc.end();
  return new Promise((resolve, reject)=>{
    stream.on('finish', ()=> resolve(full));
    stream.on('error', reject);
  });
}

module.exports = { generateInvoice };
