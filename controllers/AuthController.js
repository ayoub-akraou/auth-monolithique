export default class AuthController {
	static async showLogin(req, res) {
		res.render("login");
	}
	static async login() {}
	static async showRegister() {}
	static async register() {}
}
