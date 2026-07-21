import express from "express";
import {
  signUpPostReguestBodySchema,
  loginPostReguestBodySchema,
} from "../validation/request.validetion.js";
import { hashPasswordWithSalt } from "../utils/hash.js";
import { getUserByEmail, storeUserInDb } from "../services/user.service.js";
import { createUserToken } from "../utils/token.js";

export const router = express.Router();

// ---------user signup---------------------------------------------------------
router.post("/signup", async (req, res) => {
  // velidate the body data by zod schema
  const validationResult = await signUpPostReguestBodySchema.safeParseAsync(
    req.body,
  );

  // check the velidetion
  if (validationResult.error) {
    return res.status(400).json({ error: validationResult.error.format() });
  }

  // get the data by the zod validetion
  const { firstName, lastName, email, password } = validationResult.data;

  // get the existing user
  const existingUser = await getUserByEmail(email);

  // check is it existing user
  if (existingUser) {
    return res.status(400).json(`user with the Email ${email} already exist`);
  }

  // get the salt and hashpassword salt
  const { salt, password: hashedPassword } = hashPasswordWithSalt(password);

  // get user and store in db
  const user = await storeUserInDb({
    firstName,
    lastName,
    email,
    salt,
    password: hashedPassword,
  });
  console.log(user);
  return res.status(201).json({ data: { userId: user.id } });
});

// --user login---------------------------------------------------------------

router.post("/login", async (req, res) => {
  const validationResult = await loginPostReguestBodySchema.safeParseAsync(
    req.body,
  );

  if (validationResult.error) {
    return res.status(400).json({ error: validationResult.error.format() });
  }

  // get the data by the zod validetion
  const { email, password } = validationResult.data;

  // get the existing user
  const user = await getUserByEmail(email);

  // check is it existing user
  if (!user) {
    return res.status(400).json(`user with the Email ${email} does not exist`);
  }

  // get the salt and the hasedpassword
  const { password: hashedPassword } = hashPasswordWithSalt(
    password,
    user.salt,
  );

  // verify user with password
  if (user.password !== hashedPassword) {
    return res.status(400).json({ error: "invelid password" });
  }

  // const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);

  const token = await createUserToken({ id: user.id });

  return res.json({ token });
});
export default router;
