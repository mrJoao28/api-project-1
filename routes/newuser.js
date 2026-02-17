const express = require("express");
const router = express.Router();
const   controller = require("../controllers/newUser");

router.post("/",controller.newUser);

module.exports = router;