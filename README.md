# Rastro

Jogo de tabuleiro digital em português, executado diretamente no navegador, com um editor separado para o autor criar o percurso. O jogo continua hospedado no GitHub. Opcionalmente, login Google + Firebase guardam o tabuleiro do autor e o progresso dos jogadores na nuvem (sem token); sem essa configuração, tudo funciona localmente como antes.

## Jogador

Abra o endereço do site (GitHub Pages). O jogador vê apenas o jogo: tabuleiro, dado, vida, itens e checkpoints ⚑. Não há botão de entrar nem acesso ao editor.

- O progresso é salvo automaticamente no aparelho (IndexedDB), separado por versão do jogo. Com **Entrar com Google** (opcional, nunca obrigatório para jogar), o progresso dos checkpoints também salva na conta do jogador e acompanha ele em qualquer aparelho.
- Casas marcadas com ⚑ são **checkpoints**: ao pousar nelas, o progresso (posição, vida, chaves e itens) fica guardado. Se a vida chegar a zero, o peão renasce no último checkpoint.
- No painel da partida há **Voltar ao checkpoint** e **Começar de novo**.
- Depois do primeiro carregamento com internet, o jogo funciona offline (PWA). Limpar os dados do site apaga o progresso salvo.

O `jogo.json` atual é uma **demonstração** pequena para testar o fluxo; substitua-o pelo jogo de verdade pelo editor.

## Nuvem Google (Firebase) — sem token

O Firebase é só login + cofre de salvamentos; o jogo continua no GitHub.

1. Em [console.firebase.google.com](https://console.firebase.google.com), crie um projeto (ex.: Rastro).
2. **Authentication → Começar → Google → Ativar.** Em **Authentication → Configurações → Domínios autorizados**, adicione o domínio do jogo (ex.: `nathan1995a2013-wq.github.io`).
3. **Firestore Database → Criar banco** (modo produção). Na aba **Regras**, apague tudo, cole o conteúdo de [`firestore.rules`](firestore.rules) e publique.
4. **Configurações do projeto → Seus apps → Web (`</>`)**: registre o app e copie o bloco `firebaseConfig`.
5. No editor, toque **Configurar Firebase**, cole o bloco e salve; depois **Entrar com Google** (abre a janelinha do Google; se o navegador bloquear a janela, cai para redirecionamento). O painel **Nuvem (Google)** mostra em tempo real se você está deslogado, logado (com seu e-mail), salvando, salvo às HH:MM confirmado, ou o erro exato. Ao logar, o rascunho salva e é lido de volta para confirmar; **Salvar na nuvem agora** força o teste na hora. **Publicar na nuvem (Google)** coloca o tabuleiro no link do jogo para qualquer pessoa, também com confirmação de leitura.
Tabuleiros grandes (imagens/tiles pesados) são divididos automaticamente em pedaços abaixo do limite de 1 MiB por documento do Firestore e remontados na leitura; o tabuleiro atual e os tabuleiros salvos vão em documentos separados. Se você já tinha publicado as regras antes, cole as regras atuais de novo (elas liberam os pedaços do tabuleiro publicado) e publique.
6. Para os jogadores lerem o tabuleiro publicado e salvarem progresso na conta deles, a configuração precisa ir embutida no jogo: ela não é secreta (a segurança são as regras). Coloque o bloco em `firebase-config.json` neste repositório, no formato `{"firebaseConfig": { ... }}`, ou mande o bloco para o Coder embutir.

Regras em resumo: cada usuário só lê/escreve os próprios dados (`users/{uid}/...`); o tabuleiro publicado (`public/game`) é leitura pública e escrita só do dono — o primeiro a publicar vira o dono. O token do GitHub continua existindo como alternativa, sem ser o caminho principal.

## Administrador (autor do jogo)

O editor fica num endereço separado, que não aparece em nenhum lugar do jogo: **`admin.html`** no mesmo site (ele abre `index.html?admin=1`). Guarde esse link nos seus favoritos e não o divulgue aos jogadores.

- Crie nós e conexões direcionais, desafios (evento, espera, bloqueio, emboscada, suprimentos), casas de horda, checkpoints ⚑, fundo e tiles.
- O rascunho **não vive só no cache do celular**: com o token do GitHub colado uma vez no editor, ele é salvo automaticamente no GitHub (`rascunho.json`, separado do jogo publicado) poucos segundos depois de cada edição, junto com a lista de tabuleiros salvos. O painel mostra **“Rascunho salvo no GitHub às HH:MM”**. Limpar o cache não apaga mais o que você criou: abra o editor, toque em **Salvar rascunho no GitHub**, cole o token de novo uma vez e toque em **Restaurar do GitHub** — seu tabuleiro volta. Ao abrir o editor com o token salvo, o rascunho mais recente é restaurado sozinho; se o deste aparelho for mais novo, ele é mantido e enviado ao GitHub. Salvar rascunho **não publica** o jogo. Sem token, o rascunho fica só no aparelho (o editor avisa na tela).
- Para testar o tabuleiro que você está criando, clique em **▶ Testar este tabuleiro** no editor (no celular, ele fica no painel): a partida abre com o seu tabuleiro atual e voltar ao **Editor** restaura tudo como estava. O link público do jogo mostra só o jogo já publicado (`jogo.json`), não o rascunho em criação.
- Para **publicar**: clique em **Publicar no link do jogo** no editor. Na primeira vez, cole um token do GitHub criado em *Settings > Developer settings > Fine-grained tokens*, com acesso só a este repositório (`gh`) e permissão **Contents: Read and write** (nunca use sua senha). O token fica guardado só no seu aparelho e pode ser apagado no mesmo diálogo. O editor grava o `jogo.json` neste repositório e, a partir daí, qualquer pessoa que abrir o link do jogo joga o tabuleiro publicado; o progresso dos jogadores recomeça porque a versão do jogo mudou. Se você editar depois, o botão mostra **Publicar alterações ●** até publicar de novo. **Exportar jogo.json** continua como alternativa manual.
- Mesmo que alguém descubra o endereço do admin, as edições ficam só no aparelho dessa pessoa: publicar exige o token com acesso de escrita a este repositório.


## Interface do editor no celular

Pensado para o polegar: botões principais pequenos à esquerda (**Nó · Tiles · Desfazer · Testar · ⋯**), com a barrinha de subferramentas embaixo ao tocar um deles. Tocando **Nó** abre a barrinha dele (criar em cadeia, mover arrastando, evento, horda, checkpoint ⚑, detalhes, deletar); tocando **Tiles** abre a dele (pintar, apagar, **pegar tile** já assentado — conta-gotas —, paleta, adicionar PNGs, **inverter** (espelhar os próximos tiles, para criar diversidade), excluir tile tocando num tile assentado). No editor não aparecem dado nem vida do jogador. O painel do nó sobe como folha de baixo (bottom sheet) e o estado da nuvem fica sempre visível no topo (☁ deslogado/salvando/salvo/erro).

O salvamento automático é espaçado para não travar a edição: aparelho após ~2,5s sem editar, nuvem após ~30s de pausa e rascunho GitHub após ~60s; **Salvar na nuvem agora**, testar, publicar e sair forçam o salvamento na hora.

O login com Google é pedido **na primeira entrada** (jogo e editor), com opção de pular sem bloquear; não repete. Entrar/sair depois fica na engrenagem **⚙ Configurações**.

## Executar localmente

Sirva a pasta por HTTP, por exemplo `python -m http.server 8000`, e abra `http://localhost:8000` (jogador) ou `http://localhost:8000/admin.html` (editor). Não é necessário instalar dependências. Abrir por `file://` não carrega o `jogo.json` nem instala o PWA.

## Recursos do jogo

- Um só dado: ao jogar, o jogador já anda sozinho se houver um destino; numa bifurcação, os destinos à frente ficam destacados e basta tocar num deles. Não há opção de voltar.
- **Ajustes do jogador e da horda:** ícone **🎚 Ajustes** na barrinha esquerda do editor abre folha limpa com velocidade do jogador e, da horda, passos por turno, velocidade, quantidade, largura, espalhamento e avançado da massa. Salva sozinho e vai junto ao publicar.
- **Casa de desafio:** no editor, toque em **Nó → Desafio**; a configuração abre numa folha inferior limpa, em três seções — texto/pergunta, opções da casa e recompensas (espada, escudo, calçado, vida e chaves) — com **Aplicar** e **Remover desafio**. Sem nó selecionado, toque num nó para configurar a casa dele.
- **Seis barrinhas e 3 pickups:** visíveis ao jogador no HUD — **vida, estamina e munição da AK-47** (começa com **50 tiros**). Invisíveis ao jogador, visíveis só no editor e no modo teste — **Espada da Palavra, Escudo da Fé e Calçado das Boas Novas**; enchem pelas casas de desafio e aumentam AK-47/barricadas perto da rota (base já aparece zerada). **AK-47** dispara sozinha quando zumbis chegam muito perto, consumindo tiros; pegar outra no mapa dá mais tiros. **Barricada** começa com 1 na **bandeja de itens** na parte de baixo da tela (slots com ícone e quantidade: barricada, chave e tiros da AK-47), pegando outra guarda mais uma; no seu turno, toque no slot da **🚧 Barricada** para posicionar na **casa anterior a você, entre você e a horda**, e segurar a horda por alguns turnos, até quebrar. **Carro** surge aproximadamente a cada 30 casas à frente; ao passar por ele, você entra e avança umas 10 casas rápido, com a horda correndo ao mesmo tempo. Em **Barrinhas do jogador e pickups** você ajusta tiros iniciais, alcance/dano/cadência da AK-47, barricadas iniciais/duração e intervalo/avanço do carro; vai junto ao publicar e salva em checkpoint/progresso. A **estamina manda na velocidade do jogador**: ela **drena continuamente durante o tempo de corrida até acabar** (você ajusta no editor em quantos segundos ela zera correndo); cheio corre normal, cansando desacelera e, **zerada, segue correndo devagar na velocidade mínima**, sem parar de vez. Recupera enquanto o jogador está parado decidindo e descansando (espera/desafio). A **horda não cansa** e mantém o ritmo. Nas casas de desafio, o modal mostra **só o texto das duas escolhas, sem dicas de recompensa**, e a espera é configurada em **segundos**: o jogador fica parado recuperando estamina enquanto a horda continua avançando. Depois de escolher, aparece a **imagem do resultado daquela escolha** antes de continuar — você configura a imagem de cada escolha no editor (**Nó → Desafio**, URL ou envio de imagem); sem imagem, aparece um visual temático animado conforme o resultado. **Ganhar ou perder vida tem animação**: a barrinha de vida pulsa verde ou vermelha, sobe um **+X/−X ❤** flutuante, a tela ganha um brilho/vinheta da cor e o personagem reage (brilho de cura ou tremida de dano) — vale no desafio e quando a horda alcança o jogador.
- **Abertura corrida:** tabuleiro novo nasce **vazio** e você cria os nós de abertura **-10 até 0** e depois o **1**, em cadeia automática. O jogo já abre com o jogador disparando pelos nós de abertura e a horda visível atrás; ele para no nó 1, com a horda atrás, e já pode jogar o dado: “Faça seu movimento — comece o jogo”.
- **Sem pausa entre turnos:** não há congelamento nem tela cinzenta para lançar o dado. O dado fica **bloqueado só enquanto o jogador está se movendo** (e no modal de desafio, em que a horda espera a escolha; a espera em tempo escolhida avança a horda) e volta a funcionar ao finalizar o movimento. Enquanto o jogador está parado decidindo — antes de jogar ou escolhendo o destino na bifurcação — **a horda continua avançando no ritmo constante dela** e a estamina dele recupera; se ela encostar, tira 25 de vida com um respiro entre golpes. Com um destino só, o jogador anda na hora; aí jogador e horda se movem **ao mesmo tempo**, percorrendo suavemente a distância entre os nós. A horda nunca joga dado — ela é a morte, constante — e avança o número fixo de casas configurado (**Passos da horda por turno**, padrão 2) durante a corrida do jogador, pela rota mais curta. Mini-hordas andam metade dos passos. A câmera enquadra jogador e horda durante a corrida, e o HUD mostra a distância dela.
- **Horda-massa:** a horda é uma massa de zumbis individuais (padrão 220) inundando a pista atrás do jogador, com separação entre eles e contenção nas bordas. A massa principal segue a rota mais curta; uma parte (padrão 25%) se espalha pelas outras saídas da bifurcação e também causa dano se alcançar o jogador por um atalho. Casa bloqueada represada: a horda não passa até abrir. Na seção **Horda** do editor você ajusta tudo: passos por turno, velocidade da corrida, quantidade de zumbis, largura da horda, velocidade dos zumbis, % que se espalha, distância/empurrão entre zumbis, grade espacial e suavidade da borda. Os valores são salvos no tabuleiro e vão junto ao publicar.
- Checkpoints ⚑ com renascimento e progresso salvo no aparelho.
- Layout responsivo para desktop e celular, zoom por pinça/roda e encaixe do tabuleiro.
- Tiles PNG com célula padrão de 256 px (opção de 512 px), rotações e espelhamentos por célula. PNGs oficiais podem ficar na pasta [tiles/](tiles/).
