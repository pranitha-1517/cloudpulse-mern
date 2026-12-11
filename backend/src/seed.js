import dotenv from 'dotenv';
import connectDB from './config/db.js';
import CloudResource from './models/CloudResource.js';

dotenv.config();

const sampleResources = [
  {
    name: 'prod-api-eks-cluster',
    provider: 'AWS',
    serviceType: 'Kubernetes',
    environment: 'production',
    region: 'ap-south-1',
    monthlyCost: 240,
    status: 'running',
    owner: 'Core Platform',
    notes: 'Primary production cluster',
  },
  {
    name: 'staging-analytics-db',
    provider: 'AWS',
    serviceType: 'Database',
    environment: 'staging',
    region: 'ap-south-1',
    monthlyCost: 85,
    status: 'idle',
    owner: 'Data Team',
    notes: 'Low traffic over past 14 days',
  },
  {
    name: 'dev-ml-gpu-node',
    provider: 'GCP',
    serviceType: 'Compute',
    environment: 'development',
    region: 'asia-south1',
    monthlyCost: 130,
    status: 'idle',
    owner: 'AI Lab',
    notes: 'Spin down when experiments pause',
  },
  {
    name: 'prod-backups-blob',
    provider: 'Azure',
    serviceType: 'Storage',
    environment: 'production',
    region: 'centralindia',
    monthlyCost: 42,
    status: 'running',
    owner: 'SRE Team',
    notes: 'Daily automated snapshots',
  },
];

await connectDB();
await CloudResource.deleteMany({});
await CloudResource.insertMany(sampleResources);
console.log('Seeded CloudPulse sample resources');
process.exit(0);
