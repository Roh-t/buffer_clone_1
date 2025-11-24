const router = require("express").Router();
const auth = require("../middlewares/auth.middleware.js");
const { register, login, me } = require("../controllers/auth.controller.js");


router.post("/register", register);
router.post("/login", login);
router.get("/me", auth, me);


// quick test route
router.get("/test", (req, res) => res.json({ message: "Auth API working" }));


module.exports = router;