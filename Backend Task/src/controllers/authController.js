import jwt from 'jsonwebtoken';

export function issueToken(req, res) {
  const secret = process.env.JWT_SECRET || 'osumare-dev-secret-change-in-prod';
  const expiresIn = process.env.JWT_EXPIRES_IN || '1h';
  const username = typeof req.body?.username === 'string' && req.body.username.trim()
    ? req.body.username.trim()
    : 'demo-user';

  const token = jwt.sign({ sub: username, role: 'user' }, secret, { expiresIn });

  res.status(200).json({
    token,
    tokenType: 'Bearer',
    expiresIn,
  });
}
