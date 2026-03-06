import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import {connectDB} from "../config/db.config.js";
import fs from 'fs';

export async function login(req, res) {
  const {email, password} = req.body;
  const {userCollection} = await connectDB()
  const user = await userCollection.findOne({email});
  //console.log(req.body);

  if (!user) {
    logAuthentication(req, "Invalid Token")
    //console.error("User not found!");
    return res.status(401).json({error: "Invalid Credentials"});
  }

  const ok = await bcrypt.compare(password, user.hash);
  if (!ok) {
    /*console.debug(`User ${user}`);
    console.debug(`Password ${password}`);
    console.debug(await bcrypt.hash(password))
    console.debug(await bcrypt.hash(user.hash))*/
    logAuthentication(req, "Invalid Token")
    return res.status(401).json({error: "Invalid Credentials"});
  }
  //console.debug(ok);
  logAuthentication(req, "Erfolgreich", user.username);
  const now = Math.floor(Date.now() / 1000);
  const token = jwt.sign({
      username: user.username,
      email: user.email,
      role: user.role,
      iat: now,
    },
    process.env.JWT_SECRET,
    {
      algorithm: "HS256",
      expiresIn: "1h",
      issuer: process.env.JWT_ISSUER,
      audience: process.env.JWT_AUDIENCE,
      subject: user._id.toString(),

    }
  );
  return res.json({
    token, user: {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      role: user.role,
    }
  });
}

export async function me(req, res) {
  return res.json({user: req.user});
}

function logAuthentication(req, result, username="unbekannt") {
  const timestamp = new Date().toISOString()
  const ip = req.ip;
  const message = `${timestamp} Authentication: ${result} User: ${username} IP: ${req.ip} ${req.method} ${req.url}\n`;
  fs.appendFile("server.log", message, (err) => {
    if (err) {
      console.error(err);
    }
  })
}
