import fs from "fs";

const logger = (req, res, next) => {
    const now = new Date();
    const timestamp = now.toISOString()
    const message = `${timestamp} ${req.method} ${req.url}\n`;
    fs.appendFile("server.log", message, (err) => {})
    next();
};

export { logger };
