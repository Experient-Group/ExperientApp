const express = require("express");
const cors = require("cors");
const crypto = require("crypto");

const app = express();

app.use(cors({
  origin: "http://localhost:5000", // adjust to your frontend
  credentials: true
}));

app.use(express.json());

function makeToken(size = 32) {
  return crypto.randomBytes(size).toString("hex");
}
app.post("/user/login", (req, res) => {
  const { username, password } = req.body;

  // Mock credential check
  if (username === undefined || password === undefined || !username || !password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const accessToken = makeToken(32);
  const refreshToken = makeToken(64);

  // Access token cookie
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: false,        // must be HTTPS in real usage
    sameSite: "lax",
    path: "/"
  });

  // Refresh token cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/"
  });

  // Exact JSON response requested
  res.json({
    username: "VShah",
    active: true,
    roleId: 20,
    dateCreated: "2018-03-02T00:00:00.000Z",
    dateModified: "2018-03-02T00:00:00.000z",
    lastName: "Shah",
    firstName: "Viraj",
    displayName: "Viraj Shah",
    jiraUsername: "viraj.shah",
    intacctUserId: "EE-00112",
    userId: 41,
    emailAddress: "vshah@experient.com",
    openAtCurWeeksTimesheet: true,
    activeInterviewer: true,
    createIntacctTimesheet: true,
    roleName: "Developer"
  });
});

app.listen(4000, () => {
  console.log("Mock auth server running on http://localhost:5000");
});
