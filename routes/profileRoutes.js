const express = require("express");
const router = express.Router();
const controller = require("../controllers/profileController");
const validateProfile = require("../middleware/validateProfile");

router.get("/", controller.getAll);
router.get("/:id", controller.getOne);
router.post("/", validateProfile, controller.create);
router.put("/:id", validateProfile, controller.update);
router.delete("/:id", controller.remove);

module.exports = router;