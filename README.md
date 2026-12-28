# App de Vistoria de Campo

App web instalável (PWA) para vistorias de terminais e estações. Funciona **sem internet** depois de instalado e guarda tudo no próprio celular.

## O que ele faz

- **Uma página por item**, na ordem do percurso: ponto de referência (posição), categoria, tipo e identificação.
- **Foto com carimbo**: local, ponto, item, data/hora, vistoriador e GPS gravados na própria imagem.
- **Foto anterior**: mostra a foto, a conformidade e a descrição da vistoria anterior do mesmo item. O histórico fica no aparelho.
- **Situações padrão das fichas SEINFRA**: para os tipos de item das fichas (Estação, Terminal, TERGIP) e do Formulário de Inspeção, o vistoriador toca na situação encontrada e a conformidade é preenchida sozinha (ponto verde = conforme, vermelho = não conforme). A classificação segue o Formulário de Inspeção (opções em vermelho = não conforme) e pode ser ajustada manualmente.
- Equipe, sinalização, portas da plataforma e espelhos/janelas aceitam **várias situações** ao mesmo tempo.
- **Outros (descrever)**: última opção de cada lista. Ao marcar, abre o campo para escrever a situação; o vistoriador escolhe a conformidade. Em tipos sem situação padrão, a avaliação é Conforme / Não conforme / Não se aplica com descrição.
- **23 pontos de vistoria já cadastrados**, na ordem da rota (1. Terminal Morro Alto … 23. TERGIP), cada um com os itens da sua ficha SEINFRA: Terminal (40 itens), Estação (17) ou TERGIP (41). Os IDs são fixos e iguais em todos os celulares. Para incluir outro local, use "Novo local" e escolha uma ficha padrão. A lista fica em `catalogo.js` (`LOCAIS_SUGERIDOS`).
- As situações e as fichas ficam em `catalogo.js`, um arquivo de texto que pode ser editado.
- **Itens novos a qualquer momento** ("＋ Item aqui"): o vistoriador cria o item e preenche também os dados estáticos. A categoria é sugerida pelo tipo (ex.: extintor → Segurança), e dá para criar uma categoria nova.
- **Ponto de referência obrigatório** em todo item, então toda foto fica ligada a uma posição.
- **Exportação para Excel** (.zip com o .xlsx e a pasta `fotos/`):
  - aba *Inconformidades*: lista por item e por estação;
  - aba *Registros*: todos os itens, inclusive os pendentes, com a coluna *Situação encontrada* (situações padrão marcadas e o texto de "Outros");
  - aba *Resumo por categoria*: % de conformidade;
  - as colunas *Foto* e *Foto anterior* têm links para as imagens.
- **Mapas dos terminais** (Morro Alto, Justinópolis, São Benedito, Ibirité, Sarzedo e TERGIP): a vistoria abre no mapa. Toque num ambiente (plataforma, acesso, sanitário, prédio…) para ver os itens a vistoriar ali e percorrê-los em sequência; ao terminar, o app volta ao mapa. Cores: azul tracejado = a fazer, amarelo = iniciado, verde = ok, vermelho = não conformidade. Itens sem lugar no mapa ficam em "Geral e equipe". Os itens desses terminais são montados a partir das fichas SEINFRA, repetidos por ambiente (ex.: cada plataforma tem piso, lixeiras, bancos, iluminação, sinalização, vigas/teto, monitores e extintor). As regras ficam em `catalogo.js` (`REGRAS_MAPA`) e o mapa em `mapas.html`.
- **Mesmo elemento em pisos diferentes**: itens ligados (ex.: na TERGIP, o elevador que aparece nos pisos 1, 2 e 3, as escadas plataforma ↔ hall, hall ↔ Piso 3 e as rampas com esteira) compartilham o registro: ao vistoriar um, os outros recebem a mesma situação, conformidade, descrição e fotos. O item mostra "🔗 Mesmo elemento em…". Para ligar outros itens, use "Editar item → Mesmo elemento que".
- **Várias fotos por item** (até 8): "＋ Foto" adiciona; ✕ apaga; tocar na foto amplia e permite "Tornar principal". A principal vai na coluna "Foto" do Excel e serve de referência na próxima vistoria; as demais vão em "Fotos adicionais".
- **Componentes dos blocos**: nos sanitários (cabines, banheiro acessível, lavatórios, mictórios, fraldário e banheiros dos funcionários), cada componente recebe OK / Problema / — (não tem). Qualquer componente com problema deixa o item não conforme; no Excel aparece em "Componentes com problema". As listas ficam em `catalogo.js` (`COMPONENTES`).
- **Quantidade**: itens como cabines, pias, lixeiras, bancos, extintores, catracas, monitores e luminárias pedem o total e quantos estão com problema; a foto pode mostrar o conjunto. Liga/desliga em "Editar item → Informar quantidade". Lista padrão em `catalogo.js` (`QUANTIDADE`).
- **Vídeo curto**: até 15 s, 1 por item, gravado pelo próprio app em qualidade reduzida (480p, cerca de 1 a 2 MB). Vai no .zip com link na coluna "Vídeo" do Excel. O navegador pede permissão de câmera e microfone na primeira vez.
- **Preenchimento rápido**: "Tudo certo" marca a situação conforme da ficha e os componentes como OK; as demais situações ficam em "Encontrou problema?". A quantidade e os componentes "não tem" vêm da vistoria anterior. A barra de baixo mostra o que falta (✓ Foto · ✓ Situação) e vira "Tirar foto" quando falta a foto. Cada marcação rápida pode ser desfeita por 5 s. A conformidade é automática, com "ajustar" para mudar à mão.
- **Mapa**: o painel de baixo indica o próximo ambiente pendente com "Começar".
- **Lista em dois níveis**: primeiro os locais (pontos de referência), com quantos itens já foram avaliados; ao tocar, aparecem só os itens daquele local, percorridos em sequência.
- **Sanitários separados**: cada sanitário é um local próprio na lista — masculino, feminino e acessível (unissex) — só com os itens de banheiro (cabines, lavatórios, mictórios, espelhos, portas, condições do ambiente; fraldário no feminino; chuveiros nos sanitários do piso 1 da TERGIP). Nos terminais sem sanitário desenhado no mapa, eles ficam dentro do prédio/administração; o "Sanitário dos funcionários" também é separado. Bebedouros ficam no prédio (na TERGIP, em "Geral do terminal").
- **Jardinagem no mapa**: as áreas verdes do Morro Alto (talude norte e leste; área verde sul) e o talude de corte de São Benedito passaram a ser clicáveis, recortadas para não sobrepor vias, estacionamentos e o prédio; jardinagem e bicicletário só ficam em "Geral do terminal" quando o terminal não tem esse local no mapa.
- **Lojas e áreas de terceiros** (lojas, alimentação, bancos e serviços, táxi, Polícia Civil, Juizado da Infância e, na TERGIP, Administração e Auditório do Piso 3 — os itens da administração ficam no Geral do terminal) aparecem em cinza no mapa e não são clicáveis. A lista fica em `mapas.html` (categoria `terceiro`).
- **Sanitários do Piso 3** (TERGIP): três áreas separadas no mapa — feminino, masculino e PCD.
- **Qual o problema (componentes)**: em blocos com vários componentes (cabines, pias, mictórios, fraldário), ao marcar *Problema* num componente abre a lista de defeitos padrão dele (ex.: Torneira — Não funciona, Sem água, Vazando, Quebrada, Faltando) e um campo *Outro (descrever)*. Nos itens com quantidade (cabines, pias, mictórios), cada defeito tem um contador: informe em quantas unidades ele aparece (o maior número vira a quantidade do componente e entra em *Com problema*). No Excel, a coluna *Componentes com problema* sai como `Descarga / registro (2): Não funciona (2), Vazando (1)`. A lista de defeitos fica em `ERROS_COMP` no `catalogo.js`.
- **Qual o problema (unidades contadas)**: nos itens contados por quantidade sem componentes (lixeiras, luminárias, bancos, extintores, monitores, catracas, máquinas, totens, guichês, bebedouros, chuveiros), quando *Com problema* é maior que zero aparecem os defeitos padrão do item, cada um com contador de unidades, e o campo *Outro (descrever)*. Sai na coluna *Problema nas unidades* do Excel. A lista fica em `ERROS_QTD` no `catalogo.js`.
- **Atualização do app**: o app busca a versão nova ao abrir e recarrega sozinho uma vez quando ela chega. A reorganização dos itens está ligada à versão do catálogo (`CAT_VER` no início do `catalogo.js`): ao mudar nomes ou itens, aumente esse número.
- **Padrão de nomes dos ambientes** (todos os terminais com mapa): *Faixa de pedestres N* (antes "Travessia"), *Prédio administrativo*, *Área verde – referência*, *Plataforma N – alimentadora/troncal* (Justinópolis com ilha sul/norte e trecho curto, sem metragem), acessos em minúsculas. Na TERGIP o piso é a referência: *Escada da plataforma A (para o Piso 2)* / *Escada para a plataforma A (Piso 1)*, *Escada para o Piso 2/3*, *Esteira rolante* nos pisos 2 e 3, e os elevadores com o mesmo número em todos os pisos (*Elevador 1 (plataforma B)* no Piso 1 = Elevador 1 nos Pisos 2 e 3). Os nomes dos tipos de item seguem as fichas da SEINFRA e não foram alterados. Itens criados à mão num ambiente acompanham o novo nome.
- **Nomes dos sanitários**: em todos os mapas, os sanitários se chamam *Sanitário feminino*, *Sanitário masculino* e *Sanitário PCD*, sempre com o piso como referência (ex.: `Piso 2 · Sanitário PCD`).
- **Sanitário PCD**: no item *Banheiro acessível* há o tópico **Sanitário PCD** para informar se é **Unissex** ou **Feminino e masculino**. A resposta vem preenchida da vistoria anterior e sai na coluna *Sanitário PCD* do Excel. Ao escolher **Feminino e masculino**, os itens do sanitário PCD ficam dobrados (Identificação *Feminino* e *Masculino*) e o topo do item mostra abas para alternar entre os dois lados; cada lado tem foto, situação e conformidade próprias. Voltar para **Unissex** desfaz (itens do lado masculino com registro ficam guardados no histórico).
- **Corredores e halls** (TERGIP): os pisos de circulação são áreas clicáveis com nome genérico `<Tipo> <nº>`, numerado por piso de oeste para leste e de norte para sul (o ponto aparece como `Piso 2 · Hall 1`). Tipos: **Calçada** (externa, junto às baias), **Saguão** (área aberta grande do térreo), **Hall** (área aberta em frente a escadas, bilheterias ou entrada) e **Corredor** (passagem linear). Piso 1: Calçada 1–2, Saguão 1–3. Piso 2: Corredor 1 (sanitários), Corredor 2 (lojas) em três trechos 2.1–2.3, Hall 1 (escadas) em três trechos 1.1–1.3, Hall 2 (bilheterias), Hall 3 (entrada). Piso 3: Corredor 1 (norte do vão), Corredor 2 (sul), Corredor 3 (oeste) e Corredor 4 (leste, entre o vão e a Administração). Itens por tipo — **Calçada**: Passeios e rampas de acesso, Sinalização horizontal/tátil, Iluminação, Lixeiras, Bancos e assentos, Vigas/pilastras/teto (cobertura). **Corredor**: Piso, Sinalização horizontal/tátil, Iluminação, Lixeiras, Vigas/pilastras/teto, Paredes, Extintor. **Saguão** e **Hall**: os do corredor + Bancos e assentos; Hall 1 (escadas) e Hall 2 (bilheterias) também Monitores; Hall 3 (entrada) também Espelhos/janelas. Corredores e halls compridos são cortados em trechos de tamanho parecido, numerados na mesma ordem (`Corredor 2.1`, `2.2`…), com o corte num marco visível — na TERGIP, entre as escadas C/D e E/F (trechos A–C, D–E e F–H). Categoria `corredor` em `mapas.html`.
- **Cadastro com fotos de referência**: "Exportar cadastro com fotos" gera um .zip com a planilha dos itens (ID item, Local, Ponto de referência, Categoria, Tipo do item, Identificação, Ordem, Ativo) e a foto mais recente de cada item, com data, vistoriador, conformidade e situação. Em outro celular, "Importar cadastro" com esse .zip traz os itens e as fotos: na vistoria seguinte, cada item mostra a "Referência importada" para o vistoriador achar o lugar.
- Se editar a planilha no computador, mantenha o .xlsx e a pasta `fotos` juntos e compacte de novo em .zip. Também dá para importar só a planilha (os itens são atualizados e as fotos já importadas continuam) ou selecionar a planilha junto com as fotos.
- Os itens mantêm o mesmo ID em todos os aparelhos, então as vistorias feitas em celulares diferentes continuam ligadas ao mesmo item.
- **Backup completo** (.zip com dados e fotos) e restauração, para trocar de aparelho ou se proteger de perda de dados.

## Logo no cabeçalho

Coloque o arquivo oficial do logo com o nome `logo.png` na mesma pasta do `index.html` (de preferência a versão em branco/negativo, com fundo transparente, para ficar legível sobre o verde). Sem o arquivo, o cabeçalho aparece só com o título.

## Como publicar (GitHub Pages, grátis)

1. Crie um repositório no GitHub (ex.: `vistoria-campo`) e envie **todos os arquivos desta pasta**, incluindo `lib/`.
2. No repositório: **Settings → Pages → Branch: main / (root) → Save**.
3. Em 1 ou 2 minutos o app fica em `https://SEU-USUARIO.github.io/vistoria-campo/`.

O app precisa de HTTPS para usar GPS, câmera e o modo offline. O GitHub Pages já oferece HTTPS.

## Como instalar no celular

- **Android (Chrome)**: abra o endereço → menu ⋮ → **Instalar app** (ou "Adicionar à tela inicial").
- **iPhone (Safari)**: abra o endereço → Compartilhar → **Adicionar à Tela de Início**.

Abra o app uma vez com internet. Depois disso ele funciona offline. Na primeira foto, permita o acesso à localização.

## Cuidados

- Os dados ficam **só no aparelho**. Faça **backup** com frequência e não limpe os dados do navegador.
- **Liberar espaço no celular** (tela inicial → Ferramentas): mostra quanto ocupam as fotos e permite apagar vistorias escolhidas. Por padrão, a foto mais recente de cada item é mantida como referência para a próxima vistoria. Vistorias ainda não exportadas aparecem em vermelho e o app avisa antes de apagar. Também apaga arquivos sem uso. Se o armazenamento encher durante uma foto, o app avisa e abre essa ferramenta.
- No iPhone, o Safari pode apagar dados de sites não usados por várias semanas. Instale o app na Tela de Início e faça backups.
- Para publicar uma nova versão do app, altere o número em `CACHE='vistoria-v17'` no `sw.js` (ex.: `v18`). Os celulares atualizam na abertura seguinte com internet.
