const { findUserByEmail, createUser } = require("../models/userModels");

const authController = {
  // GET /login
  loginPage(req, res) {
    if (req.session.user) return res.redirect("/");
    res.render("login", { error: null });
  },

  // POST /login
  login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.render("login", { error: "Preencha todos os campos." });
    }

    const user = findUserByEmail(email);

    if (!user || user.password !== password) {
      return res.render("login", { error: "E-mail ou senha incorretos." });
    }

    req.session.user = { id: user.id, name: user.name, email: user.email };
    res.redirect("/");
  },

  // GET /register
  registerPage(req, res) {
    if (req.session.user) return res.redirect("/");
    res.render("register", { error: null });
  },

  // POST /register
  register(req, res) {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.render("register", { error: "Preencha todos os campos." });
    }

    if (password !== confirmPassword) {
      return res.render("register", { error: "As senhas não coincidem." });
    }

    if (findUserByEmail(email)) {
      return res.render("register", {
        error: "Este e-mail já está cadastrado.",
      });
    }

    const user = createUser(name, email, password);
    req.session.user = { id: user.id, name: user.name, email: user.email };
    res.redirect("/");
  },

  // GET /logout
  logout(req, res) {
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.redirect("/login");
    });
  },
};

module.exports = authController;
