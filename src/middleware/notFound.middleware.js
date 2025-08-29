export function notFound(req, res) {
  return res.status(404).json({
    is_success: false,
    error: "NotFound",
    message: "Route not found"
  });
}
