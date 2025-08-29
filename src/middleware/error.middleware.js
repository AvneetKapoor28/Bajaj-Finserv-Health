// Central error handler – keep responses consistent
export function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.statusCode || 500;
  return res.status(status).json({
    is_success: false,
    error: err.name || "ServerError",
    message: err.message || "Something went wrong"
  });
}
