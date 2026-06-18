/**
 * @module homeController
 * @description Controller responsável pela interceptação das requisições HTTP
 * relacionadas ao feed principal da rede social Chirp. Gerencia a exibição
 * do timeline, criação de postagens, curtidas, comentários e exclusão de posts.
 * Todas as rotas deste controller requerem autenticação via middleware `auth`.
 */

const {
  getAllPosts,
  createPost,
  toggleLike,
  addComment,
  deletePost,
} = require("../models/userModels");

/**
 * @namespace homeController
 * @description Intercepta as requisições HTTP das rotas protegidas do feed
 * e orquestra as operações de CRUD sobre postagens.
 */
const homeController = {

  /**
   * Renderiza a página principal (feed) com todas as postagens existentes.
   * As postagens são retornadas em ordem cronológica inversa (mais recentes primeiro).
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Utiliza `req.session.user` para obter os dados do usuário autenticado.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Renderiza a view `feed` com as variáveis `user` e `posts`.
   */
  index(req, res) {
    const user = req.session.user;
    const posts = getAllPosts();
    res.render("feed", { user, posts });
  },

  /**
   * Processa a criação de uma nova postagem ("chirp") pelo usuário autenticado.
   * Valida que o conteúdo não esteja vazio antes de persistir na base.
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Espera `req.body.content` com o texto da postagem via formulário POST.
   *   Utiliza `req.session.user.id` para vincular o autor.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Redireciona para `/` após o processamento.
   */
  newPost(req, res) {
    const { content } = req.body;
    if (content && content.trim()) {
      createPost(req.session.user.id, content.trim());
    }
    res.redirect("/");
  },

  /**
   * Registra uma curtida em uma postagem específica identificada pelo
   * parâmetro de rota `:id`.
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Utiliza `req.params.id` para identificar a postagem alvo.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Redireciona para `/` após incrementar o contador de likes.
   */
  like(req, res) {
    toggleLike(parseInt(req.params.id));
    res.redirect("/");
  },

  /**
   * Adiciona um comentário textual a uma postagem específica identificada
   * pelo parâmetro de rota `:id`. Valida que o texto não esteja vazio.
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Espera `req.body.text` com o conteúdo do comentário via formulário POST.
   *   Utiliza `req.params.id` para a postagem e `req.session.user.id` para o autor.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Redireciona para `/` após o processamento.
   */
  comment(req, res) {
    const { text } = req.body;
    if (text && text.trim()) {
      addComment(parseInt(req.params.id), req.session.user.id, text.trim());
    }
    res.redirect("/");
  },

  /**
   * Remove uma postagem do sistema, desde que o usuário autenticado seja
   * o autor original. Identifica a postagem pelo parâmetro de rota `:id`.
   *
   * @param {import('express').Request} req - Objeto de Requisição do Express.
   *   Utiliza `req.params.id` para a postagem e `req.session.user.id` para
   *   validação de autoria.
   * @param {import('express').Response} res - Objeto de Resposta do Express.
   * @returns {void} Redireciona para `/` após a tentativa de exclusão.
   */
  delete(req, res) {
    deletePost(parseInt(req.params.id), req.session.user.id);
    res.redirect("/");
  },
};

module.exports = homeController;