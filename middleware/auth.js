// Pour /registerUserInfo
const auth = (req, res, next) => {
  const deviceId = req.headers['x-device-id'] || req.body?.deviceId;
  if (!deviceId) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  req.deviceId = deviceId;
  next();
};

module.exports = auth;