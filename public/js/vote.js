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
window.voteData = { team: '', label: '', gift: '' };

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
    giftTag.textContent = 'Opción 1';
    giftCard.querySelector('.glyph').textContent = '🍼';
    window.voteData = { team: 'blue', label: 'Niño', gift: 'Pañales' };
  } else {
    pink.classList.add('active'); blue.classList.remove('active');
    result.textContent = 'Anotamos tu voto por "Niña". ¡Gracias por jugar con nosotros!';
    giftText.textContent = 'Toallitas húmedas';
    giftTag.textContent = 'Opción 1';
    giftCard.querySelector('.glyph').textContent = '🧻';
    window.voteData = { team: 'pink', label: 'Niña', gift: 'Toallitas húmedas' };
  }

  window.voteLocked = false;

  setTimeout(function() {
    var el = document.getElementById('regalos');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 400);
}

// Gift selection
function selectGift(which) {
  if (window.giftLocked === false) return;
  if (!window.voteData.label) { alert('Primero vota en la secci\u00F3n anterior'); return; }

  var label = which === 'primary' ? window.voteData.gift : 'Sorpresa';
  var cards = document.querySelectorAll('#gift-cards .card');
  for (var i = 0; i < cards.length; i++) cards[i].classList.remove('active');

  var chosen = document.getElementById(which === 'primary' ? 'gift-primary' : 'gift-secondary');
  if (chosen) chosen.classList.add('active');

  window.giftLocked = false;

  setTimeout(function() {
    var el = document.getElementById('dresscode');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 400);
}

// RSVP — send via WhatsApp
function sendRSVP(e) {
  e.preventDefault();
  var form = e.target;
  var nombre = form.nombre.value.trim();
  var invitados = form.invitados.value;

  if (!nombre) return false;

  var voto = window.voteData.label || 'aún no lo sé';
  var regalo = window.voteData.gift || 'sorpresa';
  var msg = 'Yo creo que ser\u00E1 ' + voto + ' y llevar\u00E9 ' + regalo + '. Confirmo mi asistencia con ' + invitados + '.';
  var url = 'https://wa.me/977706198?text=' + encodeURIComponent(msg);
  window.open(url, '_blank');

  setTimeout(function() {
    var el = document.getElementById('epilogo');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 400);
  return false;
}