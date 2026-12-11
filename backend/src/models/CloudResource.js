import mongoose from 'mongoose';

const cloudResourceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Resource name is required'],
      trim: true,
      minlength: [2, 'Resource name must be at least 2 characters'],
      maxlength: [80, 'Resource name cannot exceed 80 characters'],
    },
    provider: {
      type: String,
      required: [true, 'Cloud provider is required'],
      enum: {
        values: ['AWS', 'Azure', 'GCP', 'DigitalOcean'],
        message: '{VALUE} is not a supported cloud provider',
      },
    },
    serviceType: {
      type: String,
      required: [true, 'Service type is required'],
      enum: {
        values: ['Compute', 'Storage', 'Database', 'Networking', 'Kubernetes'],
        message: '{VALUE} is not a valid service category',
      },
    },
    environment: {
      type: String,
      required: [true, 'Environment is required'],
      enum: {
        values: ['development', 'staging', 'production'],
        message: '{VALUE} must be development, staging, or production',
      },
      default: 'development',
    },
    region: {
      type: String,
      required: [true, 'Region is required'],
      trim: true,
      default: 'ap-south-1',
    },
    monthlyCost: {
      type: Number,
      required: [true, 'Estimated monthly cost is required'],
      min: [0, 'Monthly cost cannot be negative'],
    },
    status: {
      type: String,
      enum: ['running', 'stopped', 'idle'],
      default: 'running',
    },
    owner: {
      type: String,
      required: [true, 'Owner or team name is required'],
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [300, 'Notes cannot exceed 300 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

cloudResourceSchema.index({ environment: 1, status: 1 });

const CloudResource = mongoose.model('CloudResource', cloudResourceSchema);
export default CloudResource;
