function toggleComment(postId) {
  const box = document.getElementById('comment-box-' + postId);
  if (box) {
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
    if (box.style.display === 'block') {
      box.querySelector('.comment-input').focus();
    }
  }
}