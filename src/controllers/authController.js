/**
 * @module authController
 * @description Controller responsável pela interceptação das requisições HTTP
 * relacionadas à autenticação de usuários (login, registro e logout).
 * Orquestra a comunicação entre as rotas de autenticação e a camada Model,
 * gerenciando o ciclo de vida da sessão do usuário via express-session.
 */

const { findUserByEmail, createUser } = require("../models/userModels");

/**
 * @namespace authController
 * @description Intercepta as requisições HTTP das rotas de autenticação
 * e orquestra as respostas de login, registro e logout.
 */
const authController = {
  /**
   * Renderiza a página de login.
   * Redireciona para a home caso o usuário já possua uma sessão ativa.
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Utiliza `req.session.user` para verificar sessão existente.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Renderiza a view `login` ou redireciona para `/`.
   */
  loginPage(req, res) {
    if (req.session.user) return res.redirect("/");
    res.render("login", { error: null });
  },

  /**
   * Processa a tentativa de autenticação do usuário.
   * Valida os campos obrigatórios, confere as credenciais contra a base de
   * dados em memória e, em caso de sucesso, cria a sessão do usuário.
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Espera `req.body.email` e `req.body.password` via formulário POST.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Redireciona para `/` em caso de sucesso ou re-renderiza
   *   a view `login` com mensagem de erro.
   */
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

  /**
   * Renderiza a página de cadastro de novo usuário.
   * Redireciona para a home caso o usuário já possua uma sessão ativa.
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Utiliza `req.session.user` para verificar sessão existente.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Renderiza a view `register` ou redireciona para `/`.
   */
  registerPage(req, res) {
    if (req.session.user) return res.redirect("/");
    res.render("register", { error: null });
  },

  /**
   * Processa o cadastro de um novo usuário no sistema.
   * Realiza validações de campos obrigatórios, confirmação de senha e
   * unicidade do e-mail. Em caso de sucesso, cria o usuário na base e
   * inicia a sessão automaticamente.
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Espera `req.body.name`, `req.body.email`, `req.body.password` e
   *   `req.body.confirmPassword` via formulário POST.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Redireciona para `/` em caso de sucesso ou re-renderiza
   *   a view `register` com mensagem de erro específica.
   */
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

  /**
   * Encerra a sessão do usuário autenticado e o redireciona para a
   * página de login. Destrói os dados de sessão no servidor e limpa
   * o cookie `connect.sid` no navegador do cliente.
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Utiliza `req.session.destroy()` para invalidar a sessão.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Redireciona para `/login` após destruição da sessão.
   */
  logout(req, res) {
    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.redirect("/login");
    });
  },
};

module.exports = authController;
