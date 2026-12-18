const jwt = require('jsonwebtoken');
require('dotenv').config()


const verifyToken = async (req, resp, next) => {
  var token = req.body.token;
  if (!token) {
    return resp.status(403).json({ "status": false, "message": "Token not found" })
  }
  else {
    try {
      var decode = await jwt.verify(token, process.env.PRIVATE_KEY);
      resp.user = decode;
      next();
    }
    catch (error) {
      return resp.status(401).json({ "status": false, "message": "Token not match" })
    }
  }
}
module.exports = verifyToken;