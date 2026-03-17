import Client from '../models/Client.model.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

// @desc    Get all clients
// @route   GET /api/clients
export const getClients = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, search = '', sort = '-createdAt', category } = req.query;

  const query = {};

  if (search) {
    query.$or = [
      { firstName: { $regex: search, $options: 'i' } },
      { lastName: { $regex: search, $options: 'i' } },
    ];
  }

  if (category) {
    query.category = category;
  }

  const total = await Client.countDocuments(query);
  const clients = await Client.find(query)
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  return ApiResponse.paginated(res, clients, {
    total,
    page: parseInt(page),
    pages: Math.ceil(total / limit),
    limit: parseInt(limit),
  });
});

// @desc    Get single client
// @route   GET /api/clients/:id
export const getClient = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id).populate({
    path: 'appointments',
    populate: { path: 'serviceId' },
    options: { sort: { date: -1 } },
  });
  if (!client) {
    return ApiResponse.error(res, 'Client not found', 404);
  }
  return ApiResponse.success(res, client);
});

// @desc    Update client
// @route   PATCH /api/clients/:id
export const updateClient = asyncHandler(async (req, res) => {
  const { notes, category } = req.body;
  const client = await Client.findById(req.params.id);
  if (!client) {
    return ApiResponse.error(res, 'Client not found', 404);
  }

  if (notes !== undefined) client.notes = notes;
  if (category) client.category = category;

  await client.save();
  return ApiResponse.success(res, client, 'Client updated');
});

// @desc    Delete client
// @route   DELETE /api/clients/:id
export const deleteClient = asyncHandler(async (req, res) => {
  const client = await Client.findByIdAndDelete(req.params.id);
  if (!client) {
    return ApiResponse.error(res, 'Client not found', 404);
  }
  return ApiResponse.success(res, null, 'Client deleted');
});
