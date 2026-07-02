# JSantos Climatização 🌡️

Site oficial da **JSantos Climatização** — especialistas em instalação, reparação e manutenção de sistemas de ar condicionado em Lisboa, Portugal.

---

## 📁 Estrutura do Projeto

```
Projeto/
├── Index.html          # Página principal
├── style.css           # Estilos (CSS)
├── script.js           # Funcionalidades JavaScript
├── config.js           # Dados dinâmicos (telefone, e-mail, etc.)
├── manifest.json       # PWA manifest
├── robots.txt          # Directivas para motores de busca
├── video.mp4           # Vídeo institucional
└── imagens-HP/         # Imagens do site
    ├── homem-instalação.jpeg
    ├── instalação-e-reparação.jpeg
    ├── manutenção-preventiva.jpeg
    ├── problemas-com-ar.jpeg
    ├── logo-JSantos.jpg
    ├── background-deserto-gelo.webp
    ├── background-frio-&-calor.avif
    └── marcas-ar-condicionado.jpeg
```

---

## 🛠️ Funcionalidades

- **Página responsiva** — optimizada para mobile, tablet e desktop
- **Acessibilidade** — ARIA labels, skip-link, foco gerido
- **SEO** — meta tags, Open Graph, JSON-LD structured data, robots.txt
- **PWA** — manifest.json para instalação como app
- **Formulário de contacto** com validação JavaScript e feedback visual
- **Botão "Pedir Orçamento"** com scroll suave até ao formulário
- **WhatsApp integrado** com número completo (+351 913 774 786)
- **Smooth scroll** aprimorado com gestão de foco

---

## ✏️ Como Actualizar Dados de Contacto

Edite o ficheiro `config.js` e altere os valores em `CONFIG.contacto`:

```js
contacto: {
    telefone: "+351913774786",
    email: "contacto@jsantosclimatizacao.pt",
    whatsapp: "351913774786",
    ...
}
```

---

## 🚀 Como Publicar

1. Faça upload de todos os ficheiros para o servidor web (ou Netlify/Vercel/GitHub Pages).
2. Certifique-se de que a pasta `imagens-HP/` está incluída.
3. Atualize o URL `canonical` em `Index.html` e em `config.js` com o domínio real.

---

## 📞 Contactos

| Canal     | Informação                              |
|-----------|-----------------------------------------|
| Telefone  | +351 913 774 786                        |
| E-mail    | contacto@jsantosclimatizacao.pt         |
| WhatsApp  | https://wa.me/351913774786              |
| Morada    | Rua da Climatização, 123 — Lisboa       |

---

## 📄 Licença

© 2026 JSantos Climatização. Todos os direitos reservados.
