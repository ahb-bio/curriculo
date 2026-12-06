# Portfólio acadêmico | Antonio Henrique Bezerra

[Visitar o site](https://ahb-bio.github.io/curriculo/) · [Licença MIT](LICENSE)

Currículo e portfólio de Antonio Henrique Bezerra, doutorando em Química Biológica na Universidade Regional do Cariri (URCA) e pesquisador no LABSEMA. O site reúne formação, publicações, projetos e atividades. Sua pesquisa aborda produtos naturais de abelhas sem ferrão e seu potencial no combate à resistência bacteriana.

## O que você encontra

- **Publicações científicas:** busca por título, autor ou DOI, filtros por ano e tipo (artigo ou capítulo), links para as publicações e autoria completa expansível.
- **Formação e pesquisa:** linha do tempo da formação acadêmica, projetos em abas e painéis separados para atividades acadêmicas e formação complementar.
- **Métricas de citação:** valores cadastrados manualmente, sem sincronização automática com Google Scholar, Scopus ou Web of Science.
- **Navegação:** layout para computador e celular, temas claro e escuro, grafismos científicos e animações guiadas pela rolagem. As animações podem ser desativadas no menu e respeitam a preferência do sistema por movimento reduzido.
- **Idiomas:** português, inglês, espanhol, francês e alemão.

## Abrir no computador

Baixe o repositório como ZIP e extraia os arquivos, ou clone:

```sh
git clone https://github.com/ahb-bio/curriculo.git
cd curriculo
```

Abra `index.html` no navegador. O site é estático: não exige instalação de dependências, etapa de compilação nem banco de dados. É necessária conexão para carregar fontes e ícones externos e abrir os links para artigos e perfis.

## Organização e manutenção

| Arquivo ou pasta | Função |
|---|---|
| `index.html` e `index-*.html` | Conteúdo em português e versões traduzidas. |
| `css/` | Layout, temas, tipografia, contraste e grafismos. |
| `js/script.js` | Menu, tema e navegação. |
| `js/interactive.js` | Busca e filtros das publicações, abas e barra de progresso. |
| `js/motion.js` | Efeitos de rolagem e controle de animações. |
| `assets/` | Retrato e ilustrações do site. |

As métricas, publicações e demais informações curriculares ficam nos arquivos HTML. Ao atualizar o conteúdo, revise as versões traduzidas. O retrato atual é `assets/henrique-laboratorio.jpeg`.

## Publicação

O site é servido pelo **GitHub Pages** no endereço acima. O conteúdo publicado fica na raiz do branch `main` deste repositório. Para atualizar o site, mantenha os arquivos e pastas nessa estrutura e envie as alterações ao `main`. Não é necessário criar outro site ou alterar seu endereço.

## Licença

O código está sob a [licença MIT](LICENSE). A versão inicial do site foi desenvolvida com a assistência do Gemini, com base no currículo Lattes de Antonio Henrique Bezerra.
