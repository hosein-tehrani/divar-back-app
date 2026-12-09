function allExceptionHandler(app) {
  app.use((err, req, res, next) => {
    let status = err?.status ?? err?.statusCode ?? err?.code;
    res.status(status ?? 500).json({
      message: err?.message ?? err?.stack ?? "internalServerError",
    });
  });
}
module.exports = allExceptionHandler;
