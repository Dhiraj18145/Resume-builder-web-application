const sendEmail = require("../utils/send email.utils");

exports.emailResume = async (req, res) => {
  const { email, filePath, password } = req.body;

  await sendEmail(email, filePath, password);

  res.json({ msg: "Email sent successfully" });
};

const sendWhatsApp = require("../utils/send whatsapp.utils");

exports.whatsappResume = (req, res) => {
  const { phone, password } = req.body;

  const message = `Here is your resume. Password: ${password}`;

  const url = sendWhatsApp(phone, message);

  res.json({ whatsappLink: url });
};