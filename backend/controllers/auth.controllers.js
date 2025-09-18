const UserModel = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userRegistration = async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const userExist = await UserModel.findOne({ email });
    if (userExist)
      return res
        .status(409)
        .json({ message: "User already exist. Please Login!" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
      username,
      email,
      password: passwordHash,
    });

    res.status(201).json({ message: "User created Successfully!", user: user });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    //validate input
    if (!email || !password)
      return res.status(400).json({ message: "Enter valid data." });

    //find user
    const user = await UserModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "User does not exist" });

    //validating password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    //Genrate toekn
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    //Set cookies

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 60 * 60 * 1000,
    });

    //Send response
    res.status(200).json({
      message: "User logeed In successfully",
      userName: user.username,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const logOutUser = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });
    res.status(200).json({ message: "User Logged out successfully!" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

module.exports = { userRegistration, loginUser, logOutUser };
