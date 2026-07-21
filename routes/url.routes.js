import "dotenv/config";

import express from "express";
import { shortenPostRequestBodySchema } from "../validation/request.validetion.js";
import { nanoid } from "nanoid";
import db from "../db/index.js";
import { urlsTable } from "../models/url.model.js";
import { ensureAuthenticated } from "../middlewares/auth.middleware.js";
import { and, eq } from "drizzle-orm";

const router = express.Router();

router.post("/shorten", ensureAuthenticated, async function (req, res) {
  const validationeRusult = await shortenPostRequestBodySchema.safeDecodeAsync(
    req.body,
  );

  // check the velidetion
  if (validationeRusult.error) {
    return res.status(400).json({ error: validationeRusult.error.format() });
  }

  const { url, code } = validationeRusult.data;

  const shortCode = code ?? nanoid(6);

  const [result] = await db
    .insert(urlsTable)
    .values({ shortCode, targetUrl: url, userId: req.user.id })
    .returning({
      id: urlsTable.id,
      shortCode: urlsTable.shortCode,
      targetUrl: urlsTable.targetUrl,
    });

  return res.status(200).json({
    id: result.id,
    shortCode: result.shortCode,
    targetUrl: result.targetUrl,
  });
});

// to get all code from a perticular user with the authenticate middleware
router.get("/codes", ensureAuthenticated, async function (req, res) {
  const code = await db
    .select()
    .from(urlsTable)
    .where(eq(urlsTable.userId, req.user.id));

  return res.json({ code });
});
// delete a shortcode with the authenticate middleware
router.delete("/:id", ensureAuthenticated, async function (req, res) {
  const id = req.params.id;

  await db
    .delete(urlsTable)
    .where(and(eq(urlsTable.id, id), eq(urlsTable.userId, req.user.id)));

  return res.json(200).json({ delete: true });
});
router.get("/:shortCode", async function (req, res) {
  const code = req.params.shortCode;
  const [result] = await db
    .select({ targetUrl: urlsTable.targetUrl })
    .from(urlsTable)
    .where(eq(urlsTable.shortCode, code));

  if (!result) {
    res.status(404).json({ error: "invalid url" });
  }

  return res.redirect(result.targetUrl);
});
export default router;
