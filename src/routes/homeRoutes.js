const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const homeController = require('../controllers/homeController');

router.get('/', auth, homeController.index);
router.post('/post', auth, homeController.newPost);
router.post('/like/:id', auth, homeController.like);
router.post('/comment/:id', auth, homeController.comment);
router.post('/delete/:id', auth, homeController.delete);

module.exports = router;
