export const userController = (req, res) => {
  console.log("Middle");
  const userName = req.params.username;
  res.send(`Welcome ${userName}`);
};

export const SignIn = (req, res) => {
  console.log("This is SignIn controller!");
};

export const SignUp = (req, res) => {
  console.log("This is SignUp controller!");
};
