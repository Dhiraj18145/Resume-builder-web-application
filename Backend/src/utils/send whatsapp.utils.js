const sendWhatsApp = (phone, message) => {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};

module.exports = sendWhatsApp;
