function checkAuthenticated(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect("/login");
}
function redirectIfAuth(req, res, next) {
  if (req.isAuthenticated()) return res.redirect("/profile");
  return next();
}
module.exports = {
  checkAuthenticated,
  redirectIfAuth,
};
