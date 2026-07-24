# JSantos Climatização

Site institucional de uma empresa de instalação, manutenção e reparação de ar condicionado, desenvolvido como projeto de portfólio.

🌐 **[Ver site publicado](https://lunadiasdias22-eng.github.io/Projeto/)**

---

## 📋 Sobre o projeto

Website estático de uma página (*single-page*) para a empresa **JSantos Climatização**, com apresentação de serviços, tabela de preços, galeria e formulário de contacto.

Desenvolvido durante o curso de Desenvolvimento Web.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| **HTML5** semântico | Estrutura da página (`header`, `main`, `section`, `article`, `aside`, `footer`) |
| **CSS3** | Layout responsivo com Grid e Flexbox, variáveis CSS, `clamp()`, media queries |
| **JavaScript** (ES5/ES6) | Feedback do formulário, navegação activa com Intersection Observer, animações de entrada |
| **Google Fonts** | Tipografias *Manrope* e *Space Grotesk* |
| **Formspree** | Envio do formulário de contacto sem backend |
| **GitHub Pages** | Publicação do site |

---

## ✨ Funcionalidades

- ✅ Layout **totalmente responsivo** (desktop, tablet, mobile)
- ✅ **Acessibilidade**: skip link, `aria-label`, roles ARIA, contraste adequado
- ✅ **Formulário de contacto** funcional via Formspree (sem backend necessário)
- ✅ **Botão de WhatsApp** com número e mensagem pré-definida
- ✅ **Navegação suave** com scroll e destaque do item activo
- ✅ **Animações de entrada** ao fazer scroll (Intersection Observer)
- ✅ **Vídeo institucional** com controlos nativos
- ✅ **Galeria** de imagens com lightbox básico (nova aba)
- ✅ **Tabela de preços e horários** dos serviços
- ✅ **SEO básico** com meta tags `description` e Open Graph

---

## 📁 Estrutura do projeto

```
Projeto/
├── index.html              # Página principal
├── style.css               # Estilos e layout responsivo
├── script.js               # Interactividade (formulário, nav, animações)
├── favicon.svg             # Ícone do site
├── video.mp4               # Vídeo institucional
└── imagens-HP/
    ├── logo-JSantos.svg
    ├── homem-instalacao.svg
    ├── instalacao-e-reparacao.svg
    ├── manutencao-preventiva.svg
    ├── problemas-com-ar.svg
    ├── marcas-ar-condicionado.svg
    ├── background-deserto-gelo.svg
    └── background-frio-calor.svg
```

---

## ⚙️ Configuração do formulário (Formspree)

Para que o formulário de contacto funcione em produção:

1. Cria uma conta gratuita em [formspree.io](https://formspree.io)
2. Cria um novo formulário e copia o **Form ID** (ex: `xvgojqrz`)
3. Em `index.html`, na linha do `<form>`, substitui:
   ```
   action="https://formspree.io/f/SEU_ID_AQUI"
   ```
   por:
   ```
   action="https://formspree.io/f/xvgojqrz"
   ```

---

## 🚀 Publicação no GitHub Pages

1. Vai a **Settings → Pages** no teu repositório
2. Em *Source*, selecciona **Deploy from a branch**
3. Escolhe o branch `main` e a pasta `/ (root)`
4. Guarda — o site ficará disponível em `https://lunadiasdias22-eng.github.io/Projeto/`

---

## 📞 Contactos da empresa (dados de demonstração)

- **Telefone:** +351 913 774 786
- **E-mail:** contacto@jsantosclimatizacao.pt
- **Morada:** Rua da Climatização, 123 – Lisboa

---

*Desenvolvido por Luna Dias — Curso de Desenvolvimento Web*
