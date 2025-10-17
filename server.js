import express from "express";
import AuthController from "./controllers/AuthController.js";

const app = express();

app.get("/login", AuthController.showLogin);
app.post("/login", AuthController.login);
app.get("/register", AuthController.showRegister);
app.post("/register", AuthController.register);

app.listen("8000", () => {
	console.log("server started succesfuly");
});
