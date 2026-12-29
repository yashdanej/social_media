import express from "express";
import { env } from "./utils/env.js";
import { globalErrorHandler } from "./utils/globalErrorHandler.js";
import { authRouter } from "./routes/auth.route.js";
import { connectdb } from "./utils/config.js";
import path from "path";
import { usersRouter } from "./routes/user.route.js";
import { postRouter } from "./routes/post.route.js";

const app = express();

app.use(express.json());
app.use("/uploads", express.static(path.join(path.resolve(), "public/uploads")));
app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);
app.use("/api/post", postRouter);

app.use(globalErrorHandler);
app.listen(env.PORT, async () => {
  await connectdb();
  console.log("server started on", env.PORT);
});
