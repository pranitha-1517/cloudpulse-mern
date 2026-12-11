import mongoose from 'mongoose';
import CloudResource from '../models/CloudResource.js';

export const getResources = async (req, res, next) => {
  try {
    const { environment, provider, status, search } = req.query;
    const filter = {};

    if (environment && environment !== 'all') filter.environment = environment;
    if (provider && provider !== 'all') filter.provider = provider;
    if (status && status !== 'all') filter.status = status;
    if (search && search.trim() !== '') {
      filter.$or = [
        { name: { $regex: search.trim(), $options: 'i' } },
        { owner: { $regex: search.trim(), $options: 'i' } },
        { region: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    const resources = await CloudResource.find(filter).sort({ createdAt: -1 });

    const summary = resources.reduce(
      (acc, item) => {
        acc.totalResources += 1;
        acc.totalMonthlyCost += item.monthlyCost;
        if (item.status === 'idle') {
          acc.idleResources += 1;
          acc.potentialSavings += item.monthlyCost;
        }
        return acc;
      },
      {
        totalResources: 0,
        totalMonthlyCost: 0,
        idleResources: 0,
        potentialSavings: 0,
      }
    );

    res.status(200).json({
      success: true,
      summary,
      data: resources,
    });
  } catch (error) {
    next(error);
  }
};

export const createResource = async (req, res, next) => {
  try {
    const resource = await CloudResource.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Cloud resource registered successfully',
      data: resource,
    });
  } catch (error) {
    next(error);
  }
};

export const updateResource = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid resource ID format' });
    }

    const updated = await CloudResource.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Cloud resource not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Cloud resource updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteResource = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid resource ID format' });
    }

    const deleted = await CloudResource.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Cloud resource not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Cloud resource decommissioned',
    });
  } catch (error) {
    next(error);
  }
};
