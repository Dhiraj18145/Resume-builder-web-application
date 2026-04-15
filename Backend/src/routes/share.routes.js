const express = require("express");
const router = express.Router();
const {
  emailResume,
  whatsappResume
} = require("../controllers/share.controller");

router.post("/email", emailResume);
router.post("/whatsapp", whatsappResume);

module.exports = router;
