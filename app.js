const express = require("express");
const app = express();
const profileRoutes = require("./routes/profileRoutes");
const { notFound, errorHandler } = require("./middleware/errors");

app.use(express.json());
app.use("/api/profiles", profileRoutes);
app.use(notFound);
app.use(errorHandler);
app.listen(3000, function() {
    console.log("Server is running on port 3000")
})

