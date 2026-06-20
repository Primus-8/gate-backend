require("dotenv").config();
const connectDB = require("./src/config/db");
const express = require("express");
const cors = require("cors");
const authRoutes = require("./src/routes/authRoutes");
const authMiddleware = require("./src/middleware/authMiddleware");
const roleMiddleware = require("./src/middleware/roleMiddleware");
const subjectRoutes =
require("./src/routes/subjectRoutes");

const topicRoutes =
require("./src/routes/topicRoutes");

const contentRoutes =
require("./src/routes/contentRoutes");

const questionRoutes =
require("./src/routes/questionRoutes");






















const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);


app.use(
  "/api/topics",
  topicRoutes
);

app.use(
  "/api/content",
  contentRoutes
);
app.use(
  "/api/questions",
  questionRoutes
);













app.use(
  "/api/subjects",
  subjectRoutes
);



app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running successfully"
    });
});


app.get(
"/api/admin/test",
authMiddleware,
roleMiddleware("admin"),
(req, res) => {
res.status(200).json({
success: true,
message: "Welcome Admin"
});
}
);

const PORT = process.env.PORT || 5000;
connectDB();
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});