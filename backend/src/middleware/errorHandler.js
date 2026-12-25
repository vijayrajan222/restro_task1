const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

const errorHandler = (err, req, res, _next) => {
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      success: false,
      message: 'Database validation failed',
      errors: err.errors.map((e) => ({
        field: e.path,
        message: e.message,
      })),
    });
  }

  if (err.name === 'SequelizeDatabaseError') {
    const pgCode = err.original?.code || err.parent?.code;
    if (process.env.NODE_ENV !== 'production') {
      console.error('SequelizeDatabaseError:', err.message);
    }

    if (pgCode === '42P01') {
      return res.status(500).json({
        success: false,
        message: 'Database table is missing. Please run migrations: npm run db:migrate',
      });
    }

    return res.status(400).json({
      success: false,
      message: 'Invalid database request',
      error: process.env.NODE_ENV === 'production' ? undefined : err.message,
    });
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload',
    });
  }

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 && process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message || 'Internal server error',
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
