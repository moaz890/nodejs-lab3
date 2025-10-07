const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const userRoutes = require("./routes/user");
const postRoutes = require("./routes/post");


mongoose.connect(process.env.MONGO_URL);

app.use(express.json());
app.use(cors())

app.use("/users", userRoutes);
app.use("/posts", postRoutes);



app.listen(3000, () => {
    console.log("Server is running")
})