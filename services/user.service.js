import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { userTable } from "../models/user.model.js";

//   define Existing user
export async function getUserByEmail(email) {
  const [existingUser] = await db
    .select({
      id: userTable.id,
      firstName: userTable.firstName,
      lastName: userTable.lastName,
      email: userTable.email,
      salt: userTable.salt,
      password: userTable.password,
    })
    .from(userTable)
    .where(eq(userTable.email, email));

  return existingUser;
}

// storeing the user in the db
export async function storeUserInDb({
  firstName,
  lastName,
  email,
  salt,
  password: hashedPassword,
}) {
  const [user] = await db
    .insert(userTable)
    .values({
      firstName,
      lastName,
      email,
      salt,
      password: hashedPassword,
    })
    .returning({ id: userTable.id });

  return user;
}
