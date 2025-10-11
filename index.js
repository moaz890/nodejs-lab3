const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const userRoutes = require("./routes/user");
const postRoutes = require("./routes/post");
const errorHandler = require("./middlewares/errorHandler");
const rateLimiter = require("./middlewares/rateLimiter");
const auth = require("./middlewares/auth");
const helmet = require("helmet");
const hpp = require("hpp");
const { xss } = require("express-xss-sanitizer");


mongoose.connect(process.env.MONGO_URL);

app.use(express.json());
app.use(cors())
app.use(rateLimiter);
app.use(helmet())
app.use(xss())
app.use(hpp())
app.use("/users", userRoutes);
app.use("/posts", auth, postRoutes);

app.use(errorHandler);


app.listen(3000, () => {
    console.log("Server is running");
})

// 0ucmhwstf => image kit id