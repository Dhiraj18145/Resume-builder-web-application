module.exports = (req, res, next) => {
  const startTime = new Date(process.env.START_TIME);
  const now = new Date();

  const diff = (now - startTime) / (1000 * 60);

  if (diff > 20) {
    return res.status(403).json({
      msg: "Resume submission time has expired."
    });
  }

  next();
};
