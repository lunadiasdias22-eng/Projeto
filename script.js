/* =====================================================
   JSantos Climatização — script.js
   Funcionalidades: feedback de formulário, nav activo,
   animação de entrada ao fazer scroll.
   ===================================================== */

(function () {
  'use strict';

  /* --------------------------------------------------
     1. Formulário de contacto — feedback ao utilizador
     -------------------------------------------------- */
  var form = document.querySelector('#contactos form');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var btn = form.querySelector('button[type="submit"]');
      var textoOriginal = btn.textContent;

      btn.textContent = 'A enviar…';
      btn.disabled = true;

      // Remove mensagens de estado anteriores
      var msgAnterior = form.querySelector('.form-msg');
      if (msgAnterior) msgAnterior.remove();

      var dados = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: dados,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (res) {
          if (res.ok) {
            // Sucesso: mostra mensagem e limpa o formulário
            form.reset();
            mostrarMensagem(form, 'sucesso', '✅ Mensagem enviada com sucesso! Entraremos em contacto brevemente.');
          } else {
            return res.json().then(function (data) {
              throw new Error(data.error || 'Erro desconhecido');
            });
          }
        })
        .catch(function () {
          mostrarMensagem(form, 'erro', '❌ Ocorreu um erro ao enviar. Por favor tente novamente ou contacte-nos por telefone.');
        })
        .finally(function () {
          btn.textContent = textoOriginal;
          btn.disabled = false;
        });
    });
  }

  function mostrarMensagem(form, tipo, texto) {
    var p = document.createElement('p');
    p.className = 'form-msg form-msg--' + tipo;
    p.textContent = texto;
    p.setAttribute('role', 'alert');
    form.appendChild(p);
  }

  /* --------------------------------------------------
     2. Navegação — destaque do item activo ao fazer scroll
     -------------------------------------------------- */
  var secoes = document.querySelectorAll('section[id]');
  var linksNav = document.querySelectorAll('.header-hero nav a[href^="#"]');

  if (secoes.length && linksNav.length && 'IntersectionObserver' in window) {
    var observerNav = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          linksNav.forEach(function (link) {
            link.classList.remove('nav-activo');
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.classList.add('nav-activo');
            }
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

    secoes.forEach(function (s) { observerNav.observe(s); });
  }

  /* --------------------------------------------------
     3. Animação de entrada ao fazer scroll
     -------------------------------------------------- */
  var alvos = document.querySelectorAll(
    '#sobre .destaques, #sobre #servicos, #sobre #beneficios, ' +
    '#tabela-servicos, #contactos, #sobre-nos, #inicio'
  );

  if (alvos.length && 'IntersectionObserver' in window) {
    alvos.forEach(function (el) { el.classList.add('anim-entrada'); });

    var observerAnim = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visivel');
          observerAnim.unobserve(entry.target); // anima só uma vez
        }
      });
    }, { threshold: 0.08 });

    alvos.forEach(function (el) { observerAnim.observe(el); });
  }

})();
