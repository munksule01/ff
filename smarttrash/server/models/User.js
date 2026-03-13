import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false
  },
  userType: {
    type: String,
    enum: ['resident', 'collector'],
    required: true
  },
  // Resident specific fields
  address: {
    type: String,
    required: function() { return this.userType === 'resident'; }
  },
  // Collector specific fields
  vehicleType: {
    type: String,
    enum: ['tricycle', 'truck', 'cart'],
    required: function() { return this.userType === 'collector'; }
  },
  workingArea: {
    type: String,
    required: function() { return this.userType === 'collector'; }
  },
  vehiclePhotoUrl: {
    type: String
  },
  // Statistics
  completedJobs: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

const User = mongoose.model('User', userSchema);

export default User;
