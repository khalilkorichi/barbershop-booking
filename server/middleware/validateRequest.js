import ApiResponse from '../utils/ApiResponse.js';

/**
 * Middleware to validate request body/query/params with a Zod schema
 * @param {import('zod').ZodSchema} schema - Zod schema
 * @param {'body'|'query'|'params'} source - Where to validate
 */
const validateRequest = (schema, source = 'body') => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const messages = result.error.errors.map(
        (e) => `${e.path.join('.')}: ${e.message}`
      );
      return ApiResponse.error(res, 'Validation Error', 400, messages);
    }
    req[source] = result.data;
    next();
  };
};

export default validateRequest;
