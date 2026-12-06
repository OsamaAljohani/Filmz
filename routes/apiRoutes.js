import express from 'express';
import { apiMovies, apiMovie } from '../controllers/movieController.js';
const router = express.Router();

router.get('/api/movies', apiMovies);
router.get('/api/movies/:id', apiMovie);

export default router;