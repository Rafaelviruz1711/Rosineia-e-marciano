# Rosineia & Marciano — Casamento Foto

Versão independente do JN Foto (https://github.com/Celc-Schroeder/JN-fotos), com identidade de casamento. O motor original foi transcrito do index.html publicado no repositório, separado em camera.js e mantido com os mesmos controles e processamento; foram ajustados os nomes dos arquivos exportados. Nenhum servidor recebe fotos.

## Personalizar

Edite `casamento.js` com os nomes, data, monograma, cores, textos e, se desejar, Instagram e hashtag. A moldura e o monograma padrão são desenhados automaticamente no navegador a partir dessas opções. Os PNGs inclusos são as artes personalizadas para este casamento (fallbacks); não são atualizados em disco ao editar a configuração.

Para personalizar o retrato, coloque um PNG transparente de 1080 × 1920 na raiz e informe o nome em `molduraPersonalizada`. Para personalizar a paisagem, use um PNG transparente de 1920 × 1080 e informe o nome em `molduraHorizontal`. Para usar um logotipo próprio, coloque seu PNG na raiz e informe `logoPersonalizado`. Para garantir o ícone de atalho no iOS, substitua também `favicon.png` pelo logotipo final e prefira usar esse arquivo em `logoPersonalizado`. Configuração atual: Rosineia & Marciano, 12/12/2026, R & M, #casamento.

## Publicar sem alterar o JN Foto

1. Crie um novo repositório público `casamento-rosineia-marciano`, por exemplo na conta Celc-Schroeder. Não use JN-fotos.
2. Extraia o ZIP e carregue os arquivos da raiz (index.html, scripts, imagens e README) diretamente no novo repositório, na branch main.
3. Em Settings > Pages, selecione Deploy from a branch, main e / (root), depois Save.
4. Quando o GitHub Pages exibir o endereço, acesse via HTTPS e permita o uso da câmera no navegador.
5. O arquivo QR-Code.png aponta para https://celc-schroeder.github.io/casamento-rosineia-marciano/ (endereço sugerido, ainda não publicado ou confirmado). Se escolher outra conta ou outro nome, gere um QR novo com o endereço correto. Teste o QR após publicar e antes de imprimir.

## Tirar fotos em retrato ou paisagem

1. Abra o sistema e entre pela câmera ou pela galeria.
2. O seletor **Orientação da foto** começa em **Automática**. Gire o celular e confira a mudança da prévia e da moldura. Se a rotação estiver bloqueada no aparelho ou no navegador, desbloqueie-a ou selecione **Retrato · 1080 × 1920** ou **Paisagem · 1920 × 1080** manualmente. Para selecionar manualmente antes de importar, feche o seletor de arquivos inicial e use **Galeria** depois de ajustar a orientação.
3. Confira a moldura na prévia, tire uma foto ou escolha um arquivo da galeria e salve o JPEG. A moldura segue o formato selecionado. A foto de origem é recortada proporcionalmente para preencher o quadro.
4. Use **Outra foto** para voltar à prévia ou trocar a orientação.

O zoom e o arraste funcionam na câmera ao vivo. As fotos são processadas no próprio aparelho.

Em telas baixas na horizontal, a prévia fica à esquerda e os controles à direita. Os botões principais ocupam uma linha inteira nessa configuração.

## Testes

A detecção automática foi testada com mudanças simuladas da orientação da janela em ambas as direções, seleção manual, retorno ao modo automático, rotação durante o carregamento da moldura e após concluir uma foto. Os testes abaixo foram executados no pacote anterior à inclusão da detecção automática.

- Sintaxe verificada nos três scripts JavaScript.
- Chrome com câmera simulada: captura e JPEG nos dois formatos, zoom 4×, centralização e temporizador de 3 segundos em paisagem.
- Chrome com uma imagem de teste da galeria: alternância retrato → paisagem → retrato, resolução da prévia e do JPEG decodificado, aplicação da moldura com janela transparente, acionamento do download e retorno por **Outra foto**.
- Validação física pendente: câmera frontal e traseira, gestos de toque e compartilhamento nativo no Safari do iPhone e no Chrome do Android. Após publicar, confira também o endereço do QR Code em um celular.
