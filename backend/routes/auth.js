const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UsersModel } = require("../model/UsersModel");
const auth = require("../middleware/auth");

const isProd = process.env.NODE_ENV === "production";
const cookieOpts = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
  maxAge: 24 * 60 * 60 * 1000,
};


const giveToken = (res, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.cookie("token", token, cookieOpts).json({ success: true });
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
  try {
    const { email, password } = req.body;
    const user = await UsersModel.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: "Wrong email or password" });
    giveToken(res, user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error, try again" });
  }
});
router.post("/logout", (req, res) => {
  res.clearCookie("token").json({ success: true });
});

router.get("/me", auth, (req, res) => res.json({ loggedIn: true }));

module.exports = router;