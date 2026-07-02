/**
 * script.js — Funcionalidades principais da JSantos Climatização
 */

(function () {
    "use strict";

    /* ------------------------------------------------------------------ */
    /* 1. Smooth scroll aprimorado                                          */
    /* ------------------------------------------------------------------ */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            var target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                /* Move o foco para a secção de destino para acessibilidade */
                target.setAttribute("tabindex", "-1");
                target.focus({ preventScroll: true });
            }
        });
    });

    /* ------------------------------------------------------------------ */
    /* 2. Botão "Pedir Orçamento" — scroll suave até ao formulário         */
    /* ------------------------------------------------------------------ */
    var btnOrcamento = document.getElementById("btn-orcamento");
    if (btnOrcamento) {
        btnOrcamento.addEventListener("click", function () {
            var secContactos = document.getElementById("contactos");
            if (secContactos) {
                secContactos.scrollIntoView({ behavior: "smooth", block: "start" });
                var primeiroInput = secContactos.querySelector("input, textarea");
                if (primeiroInput) {
                    setTimeout(function () {
                        primeiroInput.focus();
                    }, 500);
                }
            }
        });
    }

    /* ------------------------------------------------------------------ */
    /* 3. Validação e envio do formulário de contacto                      */
    /* ------------------------------------------------------------------ */
    var form = document.getElementById("contacto-form");
    var feedback = document.getElementById("form-feedback");

    function mostrarFeedback(mensagem, tipo) {
        if (!feedback) return;
        feedback.textContent = mensagem;
        feedback.className = tipo; /* "sucesso" ou "erro" */
        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function esconderFeedback() {
        if (!feedback) return;
        feedback.textContent = "";
        feedback.className = "";
    }

    function validarEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            esconderFeedback();

            var nome = document.getElementById("nome").value.trim();
            var email = document.getElementById("email").value.trim();
            var mensagem = document.getElementById("mensagem").value.trim();

            /* Validação básica */
            if (!nome || nome.length < 2) {
                mostrarFeedback("Por favor, introduza o seu nome (mínimo 2 caracteres).", "erro");
                document.getElementById("nome").focus();
                return;
            }

            if (!validarEmail(email)) {
                mostrarFeedback("Por favor, introduza um endereço de e-mail válido.", "erro");
                document.getElementById("email").focus();
                return;
            }

            if (!mensagem || mensagem.length < 10) {
                mostrarFeedback("A mensagem deve ter pelo menos 10 caracteres.", "erro");
                document.getElementById("mensagem").focus();
                return;
            }

            /* Simular envio — substitua por fetch/XMLHttpRequest ao seu backend */
            var btnEnviar = form.querySelector("button[type='submit']");
            if (btnEnviar) {
                btnEnviar.disabled = true;
                btnEnviar.textContent = "A enviar…";
            }

            setTimeout(function () {
                /* 
                 * Aqui poderá integrar com um serviço de e-mail (ex.: EmailJS, Formspree)
                 * ou com o seu próprio endpoint de backend.
                 *
                 * Exemplo com Formspree:
                 *   fetch("https://formspree.io/f/SEU_ID", { method: "POST", body: new FormData(form) })
                 *     .then(res => res.ok ? mostrarFeedback("...", "sucesso") : mostrarFeedback("...", "erro"))
                 *     .catch(() => mostrarFeedback("...", "erro"));
                 */

                mostrarFeedback(
                    "✅ Mensagem enviada com sucesso! Entraremos em contacto brevemente.",
                    "sucesso"
                );
                form.reset();

                if (btnEnviar) {
                    btnEnviar.disabled = false;
                    btnEnviar.textContent = "Enviar Mensagem";
                }
            }, 800);
        });

        /* Esconde o feedback ao começar a editar */
        form.querySelectorAll("input, textarea").forEach(function (campo) {
            campo.addEventListener("input", esconderFeedback);
        });
    }

    /* ------------------------------------------------------------------ */
    /* 4. Links do WhatsApp — usar número completo de CONFIG               */
    /* ------------------------------------------------------------------ */
    var whatsappNumero =
        typeof CONFIG !== "undefined" && CONFIG.contacto
            ? CONFIG.contacto.whatsapp
            : "351913774786";

    document.querySelectorAll('a[href^="https://wa.me"]').forEach(function (link) {
        var href = link.getAttribute("href");
        /* Garante que o número está sempre presente mesmo que CONFIG não carregue */
        if (href === "https://wa.me" || href === "https://wa.me/") {
            link.setAttribute("href", "https://wa.me/" + whatsappNumero);
        }
    });

})();
