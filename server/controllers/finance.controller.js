import Finance from '../models/Finance.model.js';
import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';

// @desc    Get finance records
// @route   GET /api/finance
export const getFinanceRecords = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, type, month } = req.query;

  const query = {};
  if (type) query.type = type;

  if (month) {
    const [year, m] = month.split('-').map(Number);
    const startDate = new Date(year, m - 1, 1);
    const endDate = new Date(year, m, 0, 23, 59, 59, 999);
    query.date = { $gte: startDate, $lte: endDate };
  }

  const total = await Finance.countDocuments(query);
  const records = await Finance.find(query)
    .sort({ date: -1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  return ApiResponse.paginated(res, records, {
    total,
    page: parseInt(page),
    pages: Math.ceil(total / limit),
    limit: parseInt(limit),
  });
});

// @desc    Create finance record
// @route   POST /api/finance
export const createFinanceRecord = asyncHandler(async (req, res) => {
  const record = await Finance.create(req.body);
  return ApiResponse.created(res, record, 'Finance record created');
});

// @desc    Update finance record
// @route   PUT /api/finance/:id
export const updateFinanceRecord = asyncHandler(async (req, res) => {
  const record = await Finance.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!record) return ApiResponse.error(res, 'Record not found', 404);
  return ApiResponse.success(res, record, 'Record updated');
});

// @desc    Delete finance record
// @route   DELETE /api/finance/:id
export const deleteFinanceRecord = asyncHandler(async (req, res) => {
  const record = await Finance.findByIdAndDelete(req.params.id);
  if (!record) return ApiResponse.error(res, 'Record not found', 404);
  return ApiResponse.success(res, null, 'Record deleted');
});

// @desc    Get monthly summary
// @route   GET /api/finance/summary/:month
export const getMonthlySummary = asyncHandler(async (req, res) => {
  const [year, m] = req.params.month.split('-').map(Number);
  const startDate = new Date(year, m - 1, 1);
  const endDate = new Date(year, m, 0, 23, 59, 59, 999);

  const records = await Finance.find({
    date: { $gte: startDate, $lte: endDate },
  });

  const totalIncome = records
    .filter((r) => r.type === 'income')
    .reduce((sum, r) => sum + r.amount, 0);
  const totalExpense = records
    .filter((r) => r.type === 'expense')
    .reduce((sum, r) => sum + r.amount, 0);

  // Group by category
  const categories = {};
  records.forEach((r) => {
    const cat = r.category || 'Other';
    if (!categories[cat]) categories[cat] = { income: 0, expense: 0 };
    categories[cat][r.type] += r.amount;
  });

  return ApiResponse.success(res, {
    totalIncome,
    totalExpense,
    netProfit: totalIncome - totalExpense,
    recordCount: records.length,
    categories,
    month: req.params.month,
  });
});
