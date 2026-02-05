import express from "express";
import userRouter from "./routes/user.routes.js";
import urlRouter from "./routes/url.routes.js";
import { authenticationMiddleware } from "./middlewares/auth.middleware.js";

const app = express();
const PORT = process.env.PORT ?? 8000;

app.use(express.json());
app.use(authenticationMiddleware);

app.get("/", (req, res) => {
  return res.json({ status: "the server is running " });
});
app.use(urlRouter);
app.use("/user", userRouter);
app.listen(PORT, () => console.log(`the appp is runnign at port ${PORT}`));
