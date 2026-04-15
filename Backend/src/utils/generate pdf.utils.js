const PDFDocument = require("pdfkit");
const fs = require("fs");

const generatePDF = (resume, filePath) => {
  const doc = new PDFDocument();

  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(18).text(resume.name);
  doc.text(resume.email);
  doc.text(resume.phone);

  doc.moveDown();
  doc.text("Skills:");
  resume.skills.forEach(skill => doc.text("- " + skill));

  doc.end();
};

module.exports = generatePDF;