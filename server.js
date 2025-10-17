import express from "express";
import AuthController from "./controllers/AuthController.js";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded());

app.set("view engine", 'ejs');
app.set("views", path.join(__dirname, 'views'));

app.use(session({
	secret: "AUTH_SESSION",
	saveUninitialized: false,
	resave: false,
	cookie:{
		secure:false
	}
}))

app.get("/login", AuthController.showLogin);
app.post("/login", AuthController.login);
app.get("/register", AuthController.showRegister);
app.post("/register", AuthController.register);

app.listen("8000", () => {
	console.log("server started succesfuly");
});
