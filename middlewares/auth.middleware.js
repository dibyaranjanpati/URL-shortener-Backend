/**
 * @param {import {"express"}.Request} req
 * @param {import {"express"}.Response} res
 * @param {import {"express"}.NextFunction} next
 */

import { validUserToken } from "../utils/token.js";

// this is the middleware define for the user must have the token to acees the data with the right authority
export function authenticationMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) return next();

  if (!authHeader.startsWith("Bearer"))
    return res
      .status(400)
      .json({ error: "Authorization with header must be start with Bearer" });

  const [_, token] = authHeader.split(" ");

  const payload = validUserToken(token);

  req.user = payload;
  next();
}

/**
 * @param {import {"express"}.Request} req
 * @param {import {"express"}.Response} res
 * @param {import {"express"}.NextFunction} next
 */

// this middleware defile for check the user must have to log in to acess and use the data
export function ensureAuthenticated(req, res, next) {
  if (!req.user || !req.user.id) {
    return res
      .status(400)
      .json({ error: "You most be log in to access this resource" });
  }
  next();
}
