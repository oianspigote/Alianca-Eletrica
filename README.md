# ⚡ Catálogo Digital Aliança Elétrica 

Catálogo digital para **aluguel e venda de bicicletas elétricas**, desenvolvido com HTML, CSS e JavaScript puro. O cliente escolhe o modelo, vê os detalhes e fala direto com a loja pelo WhatsApp.

> 🚧 **Status:** em desenvolvimento. O projeto atual é apenas uma apresentação; as páginas de **Aluguel**, **Compra** e **Sobre** ainda serão criadas.

---

## 📸 Preview

![Preview do projeto](img/preview.png)

---

## ✨ Funcionalidades

- Seleção de modelo com troca dinâmica de **nome, imagem, título e descrição**
- Botão de aluguel que gera automaticamente a **mensagem personalizada no WhatsApp** com o modelo escolhido
- Efeitos de *hover* nos modelos e no botão
- Visual com fundo azul, tipografia em destaque e identidade da marca

## 🚲 Modelos disponíveis
Por enquanto são apenas modelos para place holder, logo trocarei para os modelos da loja.

| Modelo | Perfil |
|--------|--------|
| **Fusion** | Alta performance, velocidade e eficiência |
| **Etrek** | Conforto, praticidade e agilidade no dia a dia |
| **Ace** | Estilo, versatilidade e design moderno |

## 🛠️ Tecnologias

- **HTML5**
- **CSS3** (Flexbox, transições e `aspect-ratio`)
- **JavaScript** (manipulação do DOM)
- **Google Fonts** — [Bowlby One](https://fonts.google.com/specimen/Bowlby+One) e [Jost](https://fonts.google.com/specimen/Jost)

## 📁 Estrutura do projeto

```
alianca-eletrica/
├── img/
│   ├── background.jpg
│   ├── logo.png
│   ├── icone.png
│   ├── Fusion.webp
│   ├── Etrek.webp
│   └── Ace.webp
├── index.html
├── styles.css
├── script.js
└── README.md
```

## ▶️ Como executar

Não é necessário instalar nada.

```bash
# 1. Clone o repositório
git clone https://github.com/oianspigote/alianca-eletrica.git

# 2. Entre na pasta
cd alianca-eletrica

# 3. Abra o index.html no navegador
```

Se preferir, use a extensão **Live Server** do VS Code para recarregar a página automaticamente.

## 🧠 Como funciona a troca de modelos

Cada miniatura chama a função `changeModel()` ao ser clicada:

```js
changeModel(nome, titulo, descricao, caminhoDaImagem)
```

A função atualiza o conteúdo da página e monta o link do WhatsApp com `encodeURIComponent`, de forma que a mensagem já chega pronta para a loja: *"Olá, quero alugar a [modelo]"*.

### Adicionando um novo modelo

1. Coloque a imagem do modelo em `img/`
2. Adicione um novo `<img class="model">` em `index.html` com o `onclick` chamando `changeModel()`

## 🗺️ Roadmap

- [x] Apresentação inicial do projeto
- [x] Integração com WhatsApp
- [ ] Página **Homme** (apresentações e promos)
- [ ] Página **Aluguel** (planos, valores e condições)
- [ ] Página **Compra** (preços e especificações)
- [ ] Página **Sobre**
- [ ] Menu de navegação funcional entre as páginas
- [ ] Layout responsivo (celular e tablet)
- [ ] Ficha técnica de cada modelo (autonomia, velocidade, bateria)
- [ ] Publicação online (GitHub Pages)

## 👤 Autor

**Ian de Lima Spigote**
Campo Grande — MS

---

📌 *Projeto em desenvolvimento. Sugestões e melhorias são bem-vindas!*
