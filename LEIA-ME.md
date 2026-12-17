# App de Vistoria de Campo

App web instalável (PWA) para vistorias de terminais e estações. Funciona **sem internet** depois de instalado e guarda tudo no próprio celular.

## O que ele faz

- **Uma página por item**, na ordem do percurso: ponto de referência (posição), categoria, tipo e identificação.
- **Foto com carimbo**: local, ponto, item, data/hora, vistoriador e GPS gravados na própria imagem.
- **Foto anterior**: mostra a foto, a conformidade e a descrição da vistoria anterior do mesmo item. O histórico fica no aparelho.
- **Conformidade** (Conforme / Não conforme / Não se aplica) e **descrição**, com aviso quando faltam foto, conformidade ou descrição de uma não conformidade.
- **Itens novos a qualquer momento** ("＋ Item aqui"): o vistoriador cria o item e preenche também os dados estáticos. A categoria é sugerida pelo tipo (ex.: extintor → Segurança), e dá para criar uma categoria nova.
- **Ponto de referência obrigatório** em todo item, então toda foto fica ligada a uma posição.
- **Exportação para Excel** (.zip com o .xlsx e a pasta `fotos/`):
  - aba *Inconformidades*: lista por item e por estação;
  - aba *Registros*: todos os itens, inclusive os pendentes;
  - aba *Resumo por categoria*: % de conformidade;
  - as colunas *Foto* e *Foto anterior* têm links para as imagens.
- **Cadastro em Excel**: exporte, edite no escritório e importe de volta (colunas: ID item, Local, Ponto de referência, Categoria, Tipo do item, Identificação, Ordem, Ativo).
- **Backup completo** (.zip com dados e fotos) e restauração, para trocar de aparelho ou se proteger de perda de dados.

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
- No iPhone, o Safari pode apagar dados de sites não usados por várias semanas. Instale o app na Tela de Início e faça backups.
- Para publicar uma nova versão do app, altere `CACHE='vistoria-v1'` em `sw.js` (ex.: `v2`). Os celulares atualizam na abertura seguinte com internet.
