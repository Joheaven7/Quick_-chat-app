import jwt from 'jsonwebtoken';

export const generatetoken = (userId) => {
  // FIX: added expiresIn so tokens actually expire
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
  return token;
};
