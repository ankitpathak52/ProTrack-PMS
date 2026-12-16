import ApiError from "../utils/ApiError.js";
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query,
  });

  if (!result.success) {
    const errors = result.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`
    );
    throw ApiError.badRequest("Validation failed", errors);
  }

  req.body = result.data.body ?? req.body;
  req.query = result.data.query ?? req.query;
  next();
};

export default validate;
