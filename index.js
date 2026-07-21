import express from "express";
import userRouter from "./routes/user.routes.js";
import urlRouter from "./routes/url.routes.js";
import { authenticationMiddleware } from "./middlewares/auth.middleware.js";

const app = express();
const PORT = process.env.PORT ?? 8000;

// this is the middleware no 1 for json body parse from buffer
app.use(express.json());

// secons middleware for ensure the user is login and have the acess to get the velid data
app.use(authenticationMiddleware);

// default route for check the server is working or not
app.get("/", (req, res) => {
  return res.json({ status: "the server is running " });
});

app.use(urlRouter);
// do to the   the userRouter, which path is with "/user"
app.use("/user", userRouter);

// server port listener
app.listen(PORT, () => console.log(`the appp is runnign at port ${PORT}`));
