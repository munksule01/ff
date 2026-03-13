import Job from '../models/Job.js';
import User from '../models/User.js';
import cloudinary from '../config/cloudinary.js';

// Helper function to upload image to Cloudinary
const uploadToCloudinary = async (fileBuffer, folder) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: `smarttrash/${folder}` },
      (error, result) => {
        if (error) reject(error);
        else resolve(result.secure_url);
      }
    );
    uploadStream.end(fileBuffer);
  });
};

// Calculate price range based on waste size
const calculatePriceRange = (wasteSize) => {
  const ranges = {
    small: { min: 15, max: 25 },
    medium: { min: 25, max: 40 },
    large: { min: 40, max: 60 }
  };
  return ranges[wasteSize] || ranges.medium;
};

// @desc    Create new job request
// @route   POST /api/jobs
// @access  Private (Resident only)
export const createJob = async (req, res) => {
  try {
    const { wasteSize, requestedTime, address } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a photo of the waste'
      });
    }

    // Upload photo to Cloudinary
    const photoUrl = await uploadToCloudinary(req.file.buffer, 'initial-photos');

    // Get price range
    const priceRange = calculatePriceRange(wasteSize);

    // Create job
    const job = await Job.create({
      residentId: req.user._id,
      residentName: req.user.name,
      residentPhone: req.user.phone,
      residentAddress: address || req.user.address,
      wasteSize,
      requestedTime,
      initialPhotoUrl: photoUrl,
      priceRange
    });

    res.status(201).json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get available jobs for collectors
// @route   GET /api/jobs/available
// @access  Private (Collector only)
export const getAvailableJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'pending' })
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Accept a job
// @route   PUT /api/jobs/:id/accept
// @access  Private (Collector only)
export const acceptJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    if (job.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Job is no longer available'
      });
    }

    job.status = 'accepted';
    job.collectorId = req.user._id;
    job.collectorName = req.user.name;
    job.collectorPhone = req.user.phone;
    job.acceptedAt = new Date();

    await job.save();

    res.status(200).json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Upload before photo
// @route   PUT /api/jobs/:id/before-photo
// @access  Private (Collector only)
export const uploadBeforePhoto = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    if (job.collectorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a photo'
      });
    }

    const photoUrl = await uploadToCloudinary(req.file.buffer, 'before-photos');

    job.beforePhotoUrl = photoUrl;
    job.status = 'in_progress';
    await job.save();

    res.status(200).json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Upload after photo and complete job
// @route   PUT /api/jobs/:id/after-photo
// @access  Private (Collector only)
export const uploadAfterPhoto = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    if (job.collectorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a photo'
      });
    }

    const photoUrl = await uploadToCloudinary(req.file.buffer, 'after-photos');

    job.afterPhotoUrl = photoUrl;
    job.status = 'completed';
    job.completedAt = new Date();
    await job.save();

    // Update collector's completed jobs count
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { completedJobs: 1 }
    });

    res.status(200).json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get jobs for current user
// @route   GET /api/jobs/my-jobs
// @access  Private
export const getMyJobs = async (req, res) => {
  try {
    const query = req.user.userType === 'resident'
      ? { residentId: req.user._id }
      : { collectorId: req.user._id };

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Private
export const getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if user is authorized to view this job
    const isAuthorized = 
      job.residentId.toString() === req.user._id.toString() ||
      (job.collectorId && job.collectorId.toString() === req.user._id.toString());

    if (!isAuthorized) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this job'
      });
    }

    res.status(200).json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Report issue with job
// @route   PUT /api/jobs/:id/report-issue
// @access  Private
export const reportIssue = async (req, res) => {
  try {
    const { issueDescription } = req.body;
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    const isAuthorized = 
      job.residentId.toString() === req.user._id.toString() ||
      (job.collectorId && job.collectorId.toString() === req.user._id.toString());

    if (!isAuthorized) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    job.hasIssue = true;
    job.issueDescription = issueDescription;
    job.issueReportedBy = req.user.userType;
    await job.save();

    res.status(200).json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
