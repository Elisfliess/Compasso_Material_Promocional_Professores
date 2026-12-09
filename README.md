# Compasso · Materiais promocionais

Site interativo com os dois materiais promocionais da Compasso:

- **Cartas do Professor** — seis cartas da rotina do professor particular de música que viram ao passar o mouse, tocar ou usar o teclado, mostrando a dor típica e a solução Compasso.
- **Caderno “Antes do Compasso”** — a mesma semana anotada à mão e organizada no sistema, com o fluxo em cinco passos e espaço para o QR Code do protótipo.

Feito com HTML, CSS e JavaScript puros. Não precisa de build, instalação ou dependências externas.

## Arquivos

```
index.html   → estrutura e conteúdo
style.css    → identidade visual e responsividade
script.js    → cartas, abas, janela de indicação e interações
ocupacoes.js → lista de ocupações (CBO) para as sugestões de profissão
logo.png     → logo da Compasso (usada no cabeçalho, cartas e rodapé)
README.md    → este arquivo
```

## Ver no seu computador

Abra o `index.html` com dois cliques. O site funciona direto no navegador, sem servidor.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo, `compasso-materiais`).
2. Envie **todos os arquivos** para a raiz do repositório, com o `index.html` na raiz.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Clique em **Save** e aguarde de 1 a 2 minutos.
6. O site ficará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Depois é só compartilhar esse link — qualquer pessoa abre pelo navegador, sem baixar nada.

## Trocar o QR Code

O espaço reservado está em `index.html`, no comentário **QR CODE DO PROTÓTIPO** (seção do caderno).

1. Salve a imagem do QR como `qr.png` na mesma pasta.
2. Substitua o bloco `<svg class="qr">…</svg>` por:

```html
<img class="qr" src="qr.png" alt="QR Code do protótipo do Compasso">
```

O tamanho e a moldura já estão definidos no CSS (`.qr` e `.qr-caixa`).

## Botão "Indicar um cliente"

O botão fica no início da página e abre uma janela onde a pessoa informa o Instagram e a profissão de quem está indicando. O e-mail que recebe as indicações é definido no `index.html`, no atributo `data-email` do `<dialog id="modal-indicar">`.

1. Troque `contato@seudominio.com.br` pelo e-mail da equipe.
2. Publique o site e envie **uma indicação de teste**. O serviço gratuito [FormSubmit](https://formsubmit.co) manda um e-mail de ativação para esse endereço: clique no link de confirmação uma única vez. Depois disso, cada indicação chega direto na caixa de entrada.
3. Enquanto o e-mail for o provisório (ou se o envio falhar), o botão abre o aplicativo de e-mail da pessoa com a mensagem já preenchida.

### Sugestões de profissão

O campo "Profissão" sugere nomes enquanto a pessoa digita. A lista vem do arquivo `ocupacoes.js`, que fica **junto do site** e traz cerca de 2.400 ocupações da Classificação Brasileira de Ocupações (CBO, dados abertos do Ministério do Trabalho). Por isso funciona no GitHub Pages e também abrindo o `index.html` com dois cliques, sem servidor nem serviço externo. O arquivo só é carregado quando a janela é aberta.

- As áreas do Compasso (psicólogo, cabeleireiro, esteticista, personal trainer, nutricionista e professor particular) aparecem primeiro. Para mudar, edite `OCUPACOES_LOCAIS` no `script.js`.
- O campo continua livre: dá para digitar uma profissão que não esteja na lista.
- Se `ocupacoes.js` faltar na pasta, o campo funciona só com a lista local.
- Para acrescentar ou remover ocupações, edite a lista dentro de `ocupacoes.js`.

O único recurso que faz requisição a um serviço de terceiros é o FormSubmit, só no momento do envio da indicação.

## Editar os textos

- **Cartas:** abra `script.js` e altere o array `PROFISSOES` (`nome`, `dor`, `solucao`). Os ícones ficam em `ICONES`.
- **Caderno e demais textos:** edite diretamente o `index.html`.
- **Cores:** no início de `style.css`, em `:root`, estão as variáveis `--verde`, `--ouro`, `--off` e outras.

## Detalhes técnicos

- Layout responsivo: uma carta por linha no celular, duas/três no tablet e seis no computador.
- No celular, as abas **Antes / Depois** mostram uma página do caderno por vez; no computador, as duas aparecem lado a lado.
- Navegação por teclado (Tab, Enter e setas nas abas) e respeito à preferência **reduzir movimento** do sistema.
- Sem bibliotecas nem fontes externas. A única requisição de terceiros é o envio do formulário "Indicar um cliente" (veja acima).
