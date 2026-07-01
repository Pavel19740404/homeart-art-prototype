(function(){
  var KEY = 'homeart-art-theme';
  var saved = localStorage.getItem(KEY) || 'a';
  document.documentElement.setAttribute('data-theme', saved);

  document.addEventListener('DOMContentLoaded', function(){
    var btns = document.querySelectorAll('[data-theme-btn]');
    function paint(theme){
      btns.forEach(function(b){
        b.classList.toggle('active', b.getAttribute('data-theme-btn') === theme);
      });
    }
    paint(saved);
    btns.forEach(function(btn){
      btn.addEventListener('click', function(){
        var theme = btn.getAttribute('data-theme-btn');
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(KEY, theme);
        paint(theme);
      });
    });

    var form = document.querySelector('[data-inquiry-form]');
    if(form){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        var note = form.querySelector('[data-form-note]');
        if(note){ note.textContent = 'Заявка получена (демо-форма прототипа) — менеджер свяжется в рабочее время.'; }
        form.reset();
      });
    }
  });
})();
