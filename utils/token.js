import jwt from "jsonwebtoken";
import { userTokenSchema } from "../validation/token.velidation.js";

const JWT_SECRET = process.env.JWT_SECRET;

// create user token with jwt sign
export async function createUserToken(payload) {
  const validationResult = await userTokenSchema.safeParseAsync(payload);

  if (validationResult.error) throw new Error(validationResult.error.message);

  const payloadValidateData = validationResult.data;

  const token = jwt.sign(payloadValidateData, JWT_SECRET);

  return token;
}

// velidate the user token with jwt verify
export function validUserToken(token) {
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    return payload;
  } catch (error) {
    return null;
  }
}
