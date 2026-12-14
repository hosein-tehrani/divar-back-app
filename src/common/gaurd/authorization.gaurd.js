const createHttpError = require("http-errors");
const jwt = require("jsonwebtoken");
const AuthorizationMessages = require("../messages/auth.message");
const userModel = require("../../modules/user/user.model");
const cookieConstants = require("../constants/cookie.enum");
require("dotenv").config();
const authorization = async (req, res, next) => {
  try {
    const token =
      req?.cookies[cookieConstants.accessToken] ??
      req.headers?.authorization?.split(" ")[1];
    console.log({ token });
    if (!token)
      throw new createHttpError.Unauthorized(AuthorizationMessages.Login);
    const data = jwt.verify(token, process.env.JWT_SECRET_KEY);
    if (typeof data === "object" && "id" in data) {
      const user = await userModel
        .findById(data.id, {
          otp: 0,
          jwt: 0,
          __v: 0,
          updatedAt: 0,
          verifiedMobile: 0,
        })
        .lean();
      if (!user)
        throw new createHttpError.Unauthorized(
          AuthorizationMessages.UserNotFound,
        );
      req.user = user;
      return next();
    }
    throw new createHttpError.Unauthorized(AuthorizationMessages.InvalidToken);
  } catch (error) {
    next(error);
  }
};
module.exports = authorization;
