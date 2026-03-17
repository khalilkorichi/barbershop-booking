import Service from '../models/Service.model.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

// @desc    Get all services (public)
// @route   GET /api/services
export const getServices = asyncHandler(async (req, res) => {
  const { active } = req.query;
  const query = active === 'true' ? { isActive: true } : {};
  const services = await Service.find(query).sort({ createdAt: 1 });
  return ApiResponse.success(res, services);
});

// @desc    Create service
// @route   POST /api/services
export const createService = asyncHandler(async (req, res) => {
  const service = await Service.create(req.body);
  return ApiResponse.created(res, service, 'Service created');
});

// @desc    Update service
// @route   PUT /api/services/:id
export const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!service) return ApiResponse.error(res, 'Service not found', 404);
  return ApiResponse.success(res, service, 'Service updated');
});

// @desc    Delete service
// @route   DELETE /api/services/:id
export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) return ApiResponse.error(res, 'Service not found', 404);
  return ApiResponse.success(res, null, 'Service deleted');
});
