function validateProfile(req, res, next) {
  const { name, email, title, bio } = req.body || {};

  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" || !email.trim() ||
    typeof title !== "string" || !title.trim() ||
    typeof bio !== "string" || !bio.trim()
  ) {
    return res.status(400).json({
      error: "All fields are required"
    });
  }

  next();
}

module.exports = validateProfile;