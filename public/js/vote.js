// Stars background
(function() {
  var starsBg = document.getElementById('stars-bg');
  if (starsBg) {
    for (var i = 0; i < 40; i++) {
      var s = document.createElement('div');
      var size = Math.random() * 2 + 1;
      s.style.cssText = 'position:absolute; width:' + size + 'px; height:' + size + 'px; border-radius:50%; background:#C9A66B; opacity:' + (Math.random() * 0.6 + 0.2) + '; top:' + (Math.random() * 100) + '%; left:' + (Math.random() * 100) + '%;';
      starsBg.appendChild(s);
    }
  }
})();

// Vote + conditional gifts
function toggleVote(team) {
  var blue = document.getElementById('vote-blue');
  var pink = document.getElementById('vote-pink');
  var result = document.getElementById('vote-result');
  var giftText = document.getElementById('gift-primary-text');
  var giftTag = document.getElementById('gift-primary-tag');
  var giftCard = document.getElementById('gift-primary');

  if (team === 'blue') {
    blue.classList.add('active'); pink.classList.remove('active');
    result.textContent = 'Anotamos tu voto por "Niño". ¡Gracias por jugar con nosotros!';
    giftText.textContent = 'Pañales';
    giftTag.textContent = 'Regalo preferente opcional';
    giftCard.querySelector('.glyph').textContent = '🍼';
  } else {
    pink.classList.add('active'); blue.classList.remove('active');
    result.textContent = 'Anotamos tu voto por "Niña". ¡Gracias por jugar con nosotros!';
    giftText.textContent = 'Pañitos húmedos';
    giftTag.textContent = 'Regalo preferente opcional';
    giftCard.querySelector('.glyph').textContent = '🧻';
  }
}

// RSVP — send via GET (query params survive Google's redirect)
function sendRSVP(e) {
  e.preventDefault();
  var form = e.target;
  var url = 'https://script.google.com/macros/s/AKfycbzHLDX2dbusyoao2vys8fzJjhA4wS1fW0nsX25OOcTAHc4EOtLivPEgpUF8lZWxqkKK3Q/exec';
  var params = '?nombre=' + encodeURIComponent(form.nombre.value) + '&invitados=' + encodeURIComponent(form.invitados.value);
  var img = new Image();
  img.src = url + params;
  form.innerHTML = '<p style="text-align:center;color:var(--paper);font-size:17px;">¡Gracias por confirmar!</p>';
  return false;
}
