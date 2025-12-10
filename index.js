import express from "express";
import { userController } from "./controllers/userController.js";
import { SignIn } from "./controllers/userController.js";
import { SignUp } from "./controllers/userController.js";
import userRouter from "./routes/userRoutes.js";
const app = express();
app.use(express.json());

const PORT = 3000;

app.use((req, res, next) => {
  console.log("Test middleware!");
  next();
});

app.get("/", (req, res) => {
  console.log("Home");
  res.send({ name: "Ho Van Hanh 43", score: 9 });
});

app.get("/user/:username", userController);

app.get("/search", (req, res) => {
  const keyword = req.query.keyword;
  res.send(`Searching for ${keyword}`);
});

// SignIn
app.post("/user/signin", SignIn);
// SignUp
app.post("/user/signup", SignUp);

// userRouter
app.use("/user", userRouter);

//
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  res.json({
    message: `User with ${name} and email ${email}'s account is created!`,
  });
});

//
app.put("/users/:id", (req, res) => {
  const userId = req.params.id;
  const { name, email } = req.body;

  res.json({ name: "hanh" });
});

//
// app.get("*", (req, res) => {
//   res.send("Sorry. This is an invalid URL!");
// });

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
