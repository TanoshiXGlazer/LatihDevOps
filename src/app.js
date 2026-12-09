const main = require("express");
const app = main()
const port = process.env.PORT || 3000;

app.use(main.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello, World!" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});