# Rastro

Jogo de tabuleiro digital em português, executado diretamente no navegador, com um editor separado para o autor criar o percurso. Sem login e sem servidor: o jogo é um arquivo `jogo.json` dentro deste repositório.

## Jogador

Abra o endereço do site (GitHub Pages). O jogador vê apenas o jogo: tabuleiro, dados, vida, itens e checkpoints ⚑. Não há botão de entrar nem acesso ao editor.

- O progresso é salvo automaticamente no aparelho (IndexedDB), separado por versão do `jogo.json`.
- Casas marcadas com ⚑ são **checkpoints**: ao pousar nelas, o progresso (posição, vida, chaves e itens) fica guardado. Se a vida chegar a zero, o peão renasce no último checkpoint.
- No painel da partida há **Voltar ao checkpoint** e **Começar de novo**.
- Depois do primeiro carregamento com internet, o jogo funciona offline (PWA). Limpar os dados do site apaga o progresso salvo.

O `jogo.json` atual é uma **demonstração** pequena para testar o fluxo; substitua-o pelo jogo de verdade pelo editor.

## Administrador (autor do jogo)

O editor fica num endereço separado, que não aparece em nenhum lugar do jogo: **`admin.html`** no mesmo site (ele abre `index.html?admin=1`). Guarde esse link nos seus favoritos e não o divulgue aos jogadores.

- Crie nós e conexões direcionais, desafios (evento, espera, bloqueio, emboscada, suprimentos), casas de horda, checkpoints ⚑, fundo e tiles.
- O rascunho e os tabuleiros nomeados (com até cinco backups automáticos) são salvos no seu aparelho, no mesmo armazenamento que o editor antigo usava: abrindo o admin no mesmo aparelho e navegador, seu tabuleiro e seus tiles reaparecem sozinhos. Se nenhum rascunho for encontrado, o editor abre o tabuleiro de demonstração (com tiles de exemplo) e avisa na tela. Use **Importar/Exportar** para mover o tabuleiro entre aparelhos ou navegadores em JSON.
- Para testar o tabuleiro que você está criando, clique em **▶ Testar este tabuleiro** no editor (no celular, ele fica no painel): a partida abre com o seu tabuleiro atual e voltar ao **Editor** restaura tudo como estava. O link público do jogo mostra só o jogo já publicado (`jogo.json`), não o rascunho em criação.
- Para **publicar**: clique em **Publicar no link do jogo** no editor. Na primeira vez, cole um token do GitHub criado em *Settings > Developer settings > Fine-grained tokens*, com acesso só a este repositório (`gh`) e permissão **Contents: Read and write** (nunca use sua senha). O token fica guardado só no seu aparelho e pode ser apagado no mesmo diálogo. O editor grava o `jogo.json` neste repositório e, a partir daí, qualquer pessoa que abrir o link do jogo joga o tabuleiro publicado; o progresso dos jogadores recomeça porque a versão do jogo mudou. Se você editar depois, o botão mostra **Publicar alterações ●** até publicar de novo. **Exportar jogo.json** continua como alternativa manual.
- Mesmo que alguém descubra o endereço do admin, as edições ficam só no aparelho dessa pessoa: publicar exige o token com acesso de escrita a este repositório.

## Executar localmente

Sirva a pasta por HTTP, por exemplo `python -m http.server 8000`, e abra `http://localhost:8000` (jogador) ou `http://localhost:8000/admin.html` (editor). Não é necessário instalar dependências. Abrir por `file://` não carrega o `jogo.json` nem instala o PWA.

## Recursos do jogo

- Dois dados com movimento no grafo (para frente e para trás), botão **Passar dado** quando não há casa alcançável.
- Inventário: chaves, fé/escudo, espada e calçado, com especiais ativáveis.
- **Turnos alternados com pausa:** no início do turno do jogador o jogo fica pausado para rolar os dados e escolher o movimento (desafios abertos também pausam). Ao terminar os dois dados, começa o turno da horda: ela não joga dados e avança casa a casa, de forma visível, pela rota mais curta até o jogador. A câmera dá zoom out para mostrar horda e jogador juntos durante o avanço, e o HUD mostra a distância da horda.
- A horda entra após o número de turnos configurado no editor (**Horda entra após (turnos)**, padrão 2) e anda o número fixo de casas configurado (**Passos da horda por turno**, padrão 4 — o jogador anda em média cerca de 7 com os dois dados); mini-hordas de emboscada andam metade dos passos, arredondando para cima. Ao alcançar o jogador, a horda tira 25 de vida (mini-horda, 10) uma vez naquele turno e para de avançar. Sem casa de horda marcada, ela nasce atrás do início da pista (menor nó), perseguindo o jogador.
- Checkpoints ⚑ com renascimento e progresso salvo no aparelho.
- Layout responsivo para desktop e celular, zoom por pinça/roda e encaixe do tabuleiro.
- Tiles PNG com célula padrão de 256 px (opção de 512 px), rotações e espelhamentos por célula. PNGs oficiais podem ficar na pasta [tiles/](tiles/).
