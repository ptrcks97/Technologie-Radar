import jwt from 'jsonwebtoken';

export function requireAuthentication(req, res, next) {
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).send('Not authorized');
  const m = auth.match(/^Bearer\s+(.+)$/);
  if(!m) return res.status(401).send('Not authorized');

  try{
    const payload = jwt.verify(m[1], process.env.JWT_SECRET, {
      issuer: process.env.JWT_ISSUER,
      audience: process.env.JWT_AUDIENCE,
    });

    req.user = {
      id: payload.sub,
      username: payload.username,
      role: payload.role,
      email: payload.email,
    }
    next()
  }
  catch{
    return res.status(401).send('Invalid Token');
  }
}
