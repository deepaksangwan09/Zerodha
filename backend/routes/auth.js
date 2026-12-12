const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UsersModel } = require("../model/UsersModel");
const auth = require("../middleware/auth");

const giveToken = (res, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.cookie("token", token, { httpOnly: true, sameSite: "lax" }).json({ success: true });
};

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await UsersModel.findOne({ email });
  if (exists) return res.status(400).json({ message: "User already exists" });
  const hashed = await bcrypt.hash(password, 10);
  const user = await UsersModel.create({ name, email, password: hashed });
  giveToken(res, user);
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await UsersModel.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: "Wrong email or password" });
  giveToken(res, user);
});

router.post("/logout", (req, res) => {
  res.clearCookie("token").json({ success: true });
});

router.get("/me", auth, (req, res) => res.json({ loggedIn: true }));

module.exports = router;