import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  // Resident information
  residentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  residentName: String,
  residentPhone: String,
  residentAddress: {
    type: String,
    required: true
  },
  
  // Collector information
  collectorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  collectorName: String,
  collectorPhone: String,
  
  // Job details
  status: {
    type: String,
    enum: ['pending', 'accepted', 'in_progress', 'completed', 'cancelled'],
    default: 'pending'
  },
  wasteSize: {
    type: String,
    enum: ['small', 'medium', 'large'],
    required: true
  },
  requestedTime: {
    type: String,
    enum: ['now', 'today', 'tomorrow'],
    default: 'now'
  },
  
  // Photos
  initialPhotoUrl: {
    type: String,
    required: true
  },
  beforePhotoUrl: String,
  afterPhotoUrl: String,
  
  // Pricing
  priceRange: {
    min: Number,
    max: Number
  },
  finalPrice: Number,
  
  // Payment
  paymentMethod: {
    type: String,
    enum: ['cash', 'mobile_money']
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid'],
    default: 'pending'
  },
  
  // Timestamps
  acceptedAt: Date,
  completedAt: Date,
  
  // Issues/Disputes
  hasIssue: {
    type: Boolean,
    default: false
  },
  issueDescription: String,
  issueReportedBy: {
    type: String,
    enum: ['resident', 'collector']
  }
}, {
  timestamps: true
});

// Index for faster queries
jobSchema.index({ status: 1, createdAt: -1 });
jobSchema.index({ residentId: 1 });
jobSchema.index({ collectorId: 1 });

const Job = mongoose.model('Job', jobSchema);

export default Job;
