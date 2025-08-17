// script.js
// Автосчётчик «Дней в игре» — сегодня минус дата регистрации из data-registered
(function(){
  var host = document.getElementById('page');
  if (!host) return;
  var iso = host.getAttribute('data-registered');
  if (!iso) return;
  var parts = iso.split('-').map(Number);
  var start = new Date(parts[0], (parts[1]||1)-1, parts[2]||1);
  var days = Math.max(0, Math.floor((Date.now() - start.getTime())/86400000));
  var out = document.getElementById('daysInGame');
  if (out) out.textContent = String(days);
})();

// Сворачивание «Информации»
(function(){
  var btn = document.getElementById('toggleInfo');
  var body = document.getElementById('infoBody');
  if (!btn || !body) return;
  var open = true;
  btn.addEventListener('click', function(){
    open = !open;
    body.style.display = open ? '' : 'none';
    btn.textContent = open ? '▼' : '►';
  });
})();

// «Лайк» — косметика
(function(){
  var likes = document.querySelectorAll('.post .like');
  for (var i=0; i<likes.length; i++){
    (function(el){
      el.addEventListener('click', function(){
        var on = el.classList.toggle('on');
        var base = Number(el.getAttribute('data-count')||0);
        el.textContent = '♥ ' + String(on ? base+1 : base);
      });
    })(likes[i]);
  }
})();
