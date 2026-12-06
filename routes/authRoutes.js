import express from 'express';
import { showLogin, login, logout, showRegister, register } from '../controllers/userController.js';
const router = express.Router();

router.get('/login', showLogin);
router.post('/login', login);
router.get('/logout', logout);
router.get('/register', showRegister);
router.post('/register', register);

export default router;