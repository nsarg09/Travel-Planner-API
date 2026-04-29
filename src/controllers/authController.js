import { signUp, logIn } from '../services/authService.js';

export async function signUpHandler(req, res, next) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const user = await signUp(name, email, password);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
}

export async function logInHandler(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const accessToken = await logIn(email, password);
    res.json({ accessToken });
  } catch (error) {
    next(error);
  }
}