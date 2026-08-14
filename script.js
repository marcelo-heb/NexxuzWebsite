// Archivo inicial de JavaScript para NexxuzWebsite
// Actualmente contiene utilidades mínimas: año dinámico y menú móvil.

document.addEventListener('DOMContentLoaded', function(){
  // Año dinámico en el footer
  var y = new Date().getFullYear();
  var el = document.getElementById('year');
  if(el) el.textContent = y;

  // Toggle navegación móvil
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      var expanded = nav.style.display === 'flex';
      nav.style.display = expanded ? '' : 'flex';
      // Ajustes para dispositivos pequeños: columna
      if(window.innerWidth <= 600 && !expanded){
        nav.style.flexDirection = 'column';
        nav.style.background = 'var(--panel)';
        nav.style.padding = '0.5rem';
        nav.style.position = 'absolute';
        nav.style.top = '64px';
        nav.style.right = '12px';
        nav.style.border = '1px solid var(--border)';
        nav.style.borderRadius = '8px';
      } else {
        // limpiar estilos inline cuando se cierre
        nav.style.position = '';
        nav.style.top = '';
        nav.style.right = '';
        nav.style.padding = '';
        nav.style.background = '';
        nav.style.border = '';
        nav.style.borderRadius = '';
        nav.style.flexDirection = '';
      }
    });
  }

  // Botones visuales: solo evitar acción en aquellos deshabilitados o marcados explícitamente
  var buttons = document.querySelectorAll('.btn');
  buttons.forEach(function(b){
    b.addEventListener('click', function(e){
      var isDisabled = b.hasAttribute('disabled') || b.classList.contains('btn-disabled') || b.getAttribute('aria-disabled') === 'true' || b.dataset.noaction !== undefined;
      if(isDisabled){
        e.preventDefault();
        return;
      }
      // Los botones no marcados seguirán su comportamiento (por ejemplo, anclas internas).
    });
  });
});
