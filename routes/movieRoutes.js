import express from 'express';
import { checkLogin, checkAdmin } from '../middleware/auth.js';
import { listMovies, showAddForm, addMovie, deleteMovie, showEditForm, updateMovie, showMovie, addReview, showDashboard, clearLastMovie } from '../controllers/movieController.js';
const router = express.Router();

router.get('/movies', listMovies);
router.get('/addmovie', checkLogin, showAddForm);
router.post('/addmovie', checkLogin, addMovie);
router.get('/deletemovie/:id', checkLogin, checkAdmin, deleteMovie);
router.get('/updatemovie/:id', checkLogin, checkAdmin, showEditForm);
router.post('/updatemovie/:id', checkLogin, checkAdmin, updateMovie);
router.get('/movies/:id', showMovie);
router.post('/movies/:id/review', checkLogin, addReview);
router.get('/admin', checkLogin, checkAdmin, showDashboard);
router.get('/clearlast', clearLastMovie);

export default router;