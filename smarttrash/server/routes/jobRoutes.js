import express from 'express';
import {
  createJob,
  getAvailableJobs,
  acceptJob,
  uploadBeforePhoto,
  uploadAfterPhoto,
  getMyJobs,
  getJob,
  reportIssue
} from '../controllers/jobController.js';
import { protect, restrictTo } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Protect all routes
router.use(protect);

// Resident routes
router.post('/', restrictTo('resident'), upload.single('photo'), createJob);

// Collector routes
router.get('/available', restrictTo('collector'), getAvailableJobs);
router.put('/:id/accept', restrictTo('collector'), acceptJob);
router.put('/:id/before-photo', restrictTo('collector'), upload.single('photo'), uploadBeforePhoto);
router.put('/:id/after-photo', restrictTo('collector'), upload.single('photo'), uploadAfterPhoto);

// Shared routes
router.get('/my-jobs', getMyJobs);
router.get('/:id', getJob);
router.put('/:id/report-issue', reportIssue);

export default router;
