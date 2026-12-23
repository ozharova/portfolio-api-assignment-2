function notFound(req, res) {
  return res.status(404).json({
    error: "Route not found"
  });
}


function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || 500;

  return res.status(status).json({
    error: status >= 500 ? "Internal server error" : "Invalid request"
  });
}

module.exports = {
  notFound,
  errorHandler
};