const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const superAdminRoutes = require("./modules/superadmin/superadmin.routes");
const clinicRoutes = require("./modules/superadmin/routes/clinic.routes")

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use("/superadmin", superAdminRoutes);
app.use('/superadmin/clinics' , clinicRoutes);


app.get("/", (req, res) => res.send("Multi-tenant backend running"));

module.exports = app;
