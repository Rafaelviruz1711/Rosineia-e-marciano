# Rosineia & Marciano — Casamento Foto

Versão independente do JN Foto (https://github.com/Celc-Schroeder/JN-fotos), com identidade de casamento. O motor original foi transcrito do index.html publicado no repositório, separado em camera.js e mantido com os mesmos controles e processamento; foram ajustados os nomes dos arquivos exportados. Nenhum servidor recebe fotos.

## Personalizar

Edite `casamento.js` com os nomes, data, monograma, cores, textos e, se desejar, Instagram e hashtag. A moldura e o monograma padrão são desenhados automaticamente no navegador a partir dessas opções. Os PNGs inclusos são as artes personalizadas para este casamento (fallbacks); não são atualizados em disco ao editar a configuração.

Para usar sua própria moldura, coloque um PNG transparente 1080 × 1920 na raiz e informe seu nome em `molduraPersonalizada`. Para usar um logotipo próprio, coloque seu PNG na raiz e informe `logoPersonalizado`. Para garantir o ícone de atalho no iOS, substitua também `favicon.png` pelo logotipo final e prefira usar esse arquivo em `logoPersonalizado`. Configuração atual: Rosineia & Marciano, 12/12/2026, R & M, #casamento.

## Publicar sem alterar o JN Foto

1. Crie um novo repositório público `casamento-rosineia-marciano`, por exemplo na conta Celc-Schroeder. Não use JN-fotos.
2. Extraia o ZIP e carregue os arquivos da raiz (index.html, scripts, imagens e README) diretamente no novo repositório, na branch main.
3. Em Settings > Pages, selecione Deploy from a branch, main e / (root), depois Save.
4. Quando o GitHub Pages exibir o endereço, acesse via HTTPS e permita o uso da câmera no navegador.
5. O arquivo QR-Code.png aponta para https://celc-schroeder.github.io/casamento-rosineia-marciano/ (endereço sugerido, ainda não publicado ou confirmado). Se escolher outra conta ou outro nome, gere um QR novo com o endereço correto. Teste o QR após publicar e antes de imprimir.

## Validação

Os scripts passaram na verificação sintática do Node. Um teste em Chromium com os mesmos scripts inseridos diretamente no documento confirmou importação, geração e download de JPEG 1080 × 1920, fluxo de câmera simulada, zoom 4x, centralização, ampliação, alternância simulada e timer de 3 segundos, sem erros JavaScript. A navegação local foi bloqueada pelo ambiente, portanto o site publicado, o compartilhamento nativo, a câmera física e os gestos em Android/iPhone ainda precisam ser testados. A lógica original limita zoom e movimentação à câmera ao vivo, não às fotos importadas; esta característica foi preservada.

Antes do evento: testar Safari no iPhone e Chrome no Android, câmeras frontal/traseira, zoom de pinça, arraste, centralizar, galeria, timers, download, compartilhamento e QR. Usar navegador normal em vez do navegador interno de redes sociais quando possível. As imagens finais são JPEG vertical de 1080 × 1920 ou horizontal de 1920 × 1080; a resolução efetiva do conteúdo depende da câmera ou imagem de origem.

## Formato horizontal
Use o botão Formato antes de capturar ou importar uma foto. A moldura muda junto com a resolução. Após salvar, use Outra foto para trocar o formato. Esta versão requer novos testes em celulares físicos.

Validação desta atualização: teste em Chromium com scripts inseridos no documento confirmou alternância de formato e importação/exportação JPEG em 1920 × 1080 e 1080 × 1920, sem erros JavaScript. Câmeras físicas e compartilhamento nativo não foram testados nesta atualização.
