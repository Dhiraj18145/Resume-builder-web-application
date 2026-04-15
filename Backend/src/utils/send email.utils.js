const nodemailer = require("nodemailer");

const sendEmail = async (to, filePath, password) => {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.PASS
    }
  });

  await transporter.sendMail({
    from: process.env.EMAIL,
    to,
    subject: "Your Resume",
    text: `Password: ${password}`,
    attachments: [{ path: filePath }]
  });
};

module.exports = sendEmail;