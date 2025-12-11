import express from "express";
// import multer from "./config/multer";
// import { userController } from "./controllers/userController.js";
// import { SignIn } from "./controllers/userController.js";
// import { SignUp } from "./controllers/userController.js";
// import userRouter from "../routes/userRoutes.js";
// import { storage } from "./config/multer.js";
// import { startServer } from "./config/database.js";
import { dbConnection } from "./config/database.js";
import router from "./features/products/product.routes.js";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// upload handling

// const upload = multer({ storage: storage });

// app.use(upload.single("image"));

const PORT = 3000;
dbConnection();

// startServer();

// app.use((req, res, next) => {
//   console.log("Start");
//   res.on("finish", () => {
//     console.log("End");
//   });
//   next();
// });

// app.get("/", (req, res) => {
//   console.log("Middle");
//   res.send({ name: "Ho Van Hanh 43", score: 9 });
// });

// app.get("/user/:username", userController);

// app.get("/search", (req, res) => {
//   const keyword = req.query.keyword;
//   res.send(`Searching for ${keyword}`);
// });

// app.post("/user/signin", SignIn);
// app.post("/user/signup", SignUp);

app.use("/api/v1/products", router);

// app.post("/users", (req, res) => {
//   const { name, email } = req.body;
//   res.json({
//     message: `User with ${name} and email ${email}'s account is created!`,
//   });
// });

// app.put("/users/:id", (req, res) => {
//   const userId = req.params.id;
//   const { name, email } = req.body;

//   res.json({ name: "hanh" });
// });

// app.get("/home", (req, res) => {
//   const name = "Ho Van Hanh";
//   res.render("index", { name });
// });

// app.post("/form", (req, res) => {
//   console.log(req.body);
//   console.log(req.file);
//   res.send("Recieved form data!", req.body);
// });

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
