/**
 * @module userModels
 * @description Módulo de persistência em memória responsável pelo gerenciamento
 * das entidades Usuário e Postagem da rede social Chirp. Todas as operações de
 * CRUD são realizadas sobre arrays em memória (dados voláteis).
 */

/**
 * @typedef {Object} User
 * @property {number} id - Identificador único do usuário (auto-incrementado).
 * @property {string} name - Nome de exibição do usuário.
 * @property {string} email - Endereço de e-mail (utilizado como login).
 * @property {string} password - Senha do usuário armazenada em texto plano.
 */

/**
 * @typedef {Object} Comment
 * @property {string} userName - Nome do autor do comentário.
 * @property {string} text - Conteúdo textual do comentário.
 * @property {Date} createdAt - Data e hora de criação do comentário.
 */

/**
 * @typedef {Object} Post
 * @property {number} id - Identificador único da postagem (auto-incrementado).
 * @property {number} userId - ID do usuário autor da postagem.
 * @property {string} content - Conteúdo textual da postagem.
 * @property {number} likes - Contador de curtidas acumuladas.
 * @property {Comment[]} comments - Lista de comentários vinculados à postagem.
 * @property {Date} createdAt - Data e hora de criação da postagem.
 */

/**
 * @typedef {Post & { user: User }} PostWithUser
 * @description Postagem enriquecida com os dados completos do autor.
 */

/** @type {User[]} Armazena todos os usuários cadastrados na aplicação. */
const users = [];

/** @type {Post[]} Armazena todas as postagens criadas na aplicação. */
const posts = [];

/** @type {number} Controle de auto-incremento para IDs de usuário. */
let nextUserId = 1;

/** @type {number} Controle de auto-incremento para IDs de postagem. */
let nextPostId = 1;

// ============================================================================
// USERS — Funções de persistência e consulta de usuários
// ============================================================================

/**
 * Cria um novo usuário e o persiste no array em memória.
 *
 * @param {string} name - Nome de exibição do novo usuário.
 * @param {string} email - Endereço de e-mail único para autenticação.
 * @param {string} password - Senha em texto plano.
 * @returns {User} O objeto do usuário recém-criado, incluindo o ID gerado.
 *
 * @example
 * const user = createUser('Maria', 'maria@email.com', 'senha123');
 * // => { id: 1, name: 'Maria', email: 'maria@email.com', password: 'senha123' }
 */
function createUser(name, email, password) {
  const user = {
    id: nextUserId++,
    name,
    email,
    password
  };
  users.push(user);
  return user;
}

/**
 * Busca um usuário pelo endereço de e-mail cadastrado.
 *
 * @param {string} email - O e-mail do usuário a ser localizado.
 * @returns {User | undefined} O objeto do usuário encontrado ou `undefined`
 * caso nenhum registro corresponda ao e-mail informado.
 */
function findUserByEmail(email) {
  return users.find(u => u.email === email);
}

/**
 * Busca um usuário pelo seu identificador numérico.
 *
 * @param {number} id - O ID único do usuário.
 * @returns {User | undefined} O objeto do usuário encontrado ou `undefined`
 * caso o ID não exista na base.
 */
function findUserById(id) {
  return users.find(u => u.id === id);
}

// ============================================================================
// POSTS — Funções de persistência e manipulação de postagens
// ============================================================================

/**
 * Recupera todas as postagens existentes, enriquecidas com os dados do autor,
 * ordenadas da mais recente para a mais antiga.
 *
 * @returns {PostWithUser[]} Array de postagens com informações do usuário
 * autor embutidas no campo `user`, ordenado por `createdAt` descendente.
 */
function getAllPosts() {
  return posts
    .map(post => {
      const user = findUserById(post.userId);
      return { ...post, user };
    })
    .sort((a, b) => b.createdAt - a.createdAt);
}

/**
 * Cria uma nova postagem vinculada a um usuário e a persiste em memória.
 *
 * @param {number} userId - ID do usuário autor da postagem.
 * @param {string} content - Conteúdo textual da postagem (texto do "chirp").
 * @returns {Post} O objeto da postagem recém-criada com likes zerado e
 * array de comentários vazio.
 *
 * @example
 * const post = createPost(1, 'Meu primeiro chirp!');
 * // => { id: 1, userId: 1, content: '...', likes: 0, comments: [], createdAt: Date }
 */
function createPost(userId, content) {
  const post = {
    id: nextPostId++,
    userId,
    content,
    likes: 0,
    comments: [],
    createdAt: new Date()
  };
  posts.push(post);
  return post;
}

/**
 * Incrementa o contador de curtidas de uma postagem específica.
 *
 * @param {number} postId - ID da postagem a ser curtida.
 * @returns {Post | null} O objeto da postagem atualizado com o novo valor de
 * likes, ou `null` caso a postagem não seja encontrada.
 */
function toggleLike(postId) {
  const post = posts.find(p => p.id === postId);
  if (!post) return null;
  post.likes++;
  return post;
}

/**
 * Adiciona um comentário textual a uma postagem existente.
 *
 * @param {number} postId - ID da postagem que receberá o comentário.
 * @param {number} userId - ID do usuário autor do comentário.
 * @param {string} text - Conteúdo textual do comentário.
 * @returns {Post | null} O objeto da postagem atualizado com o novo comentário
 * adicionado ao array `comments`, ou `null` caso a postagem não exista.
 *
 * @throws {TypeError} Pode lançar erro se o `userId` não corresponder a um
 * usuário válido (acesso a `user.name` de `undefined`).
 */
function addComment(postId, userId, text) {
  const post = posts.find(p => p.id === postId);
  if (!post) return null;
  const user = findUserById(userId);
  post.comments.push({ userName: user.name, text, createdAt: new Date() });
  return post;
}

/**
 * Remove uma postagem do array em memória, desde que pertença ao usuário
 * informado (verificação de autoria).
 *
 * @param {number} postId - ID da postagem a ser excluída.
 * @param {number} userId - ID do usuário solicitante (deve ser o autor).
 * @returns {boolean} `true` se a postagem foi encontrada e removida com
 * sucesso; `false` caso a postagem não exista ou não pertença ao usuário.
 */
function deletePost(postId, userId) {
  const idx = posts.findIndex(p => p.id === postId && p.userId === userId);
  if (idx === -1) return false;
  posts.splice(idx, 1);
  return true;
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  getAllPosts,
  createPost,
  toggleLike,
  addComment,
  deletePost
};