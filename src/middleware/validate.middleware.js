export const validateBody = (schema) => (req, res, next) => {
  const { value, error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      is_success: false,
      error: "ValidationError",
      details: error.details.map((d) => d.message)
    });
  }
  req.validatedBody = value;
  next();
};
