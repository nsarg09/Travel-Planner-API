import express from 'express';
import { authenticate } from '../middleware/authMiddleware.js';
import {
  createTrip,
  getTrips,
  getTrip,
  updateTrip,
  deleteTrip
} from '../controllers/tripController.js';

const router = express.Router();

router.post('/', authenticate, createTrip);
router.get('/', authenticate, getTrips);
router.get('/:id', authenticate, getTrip);
router.put('/:id', authenticate, updateTrip);
router.delete('/:id', authenticate, deleteTrip);

export default router;