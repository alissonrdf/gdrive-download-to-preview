# Materiais para publicação · 1.2.0

| Destino | Orientações | Português | English | Español |
| --- | --- | --- | --- | --- |
| Chrome Web Store | [Guia de envio](chrome-web-store/README.md) | [Ficha](chrome-web-store/pt-BR/listing.md) | [Listing](chrome-web-store/en/listing.md) | [Ficha](chrome-web-store/es/listing.md) |
| Firefox Add-ons | [Guia de envio](firefox-addons/README.md) | [Ficha](firefox-addons/pt-BR/listing.md) | [Listing](firefox-addons/en/listing.md) | [Ficha](firefox-addons/es/listing.md) |

A instalação e os comandos foram testados em perfis separados. As lojas ainda precisam receber e revisar a atualização. Os materiais desta pasta não fazem parte da extensão instalada.

## Seleção de imagens

- Em cada loja, `screenshots/{pt-BR,en,es}/` contém PNGs RGB de 1280 × 800. O arquivo `1-menu.png` mostra o clique direito e o comando realçado. `2-tabs.png` mostra a página ativa e a prévia na aba adjacente. `3-detail.png` amplia os detalhes dessas duas capturas, com texto localizado.
- Na Chrome Web Store use o conjunto do idioma correspondente. Para o AMO, recomenda-se o par de capturas sem texto sobreposto em pt-BR, com as respectivas legendas nos três idiomas. A terceira imagem é opcional.
- O ícone do Chrome, o [bloco de 440 × 280](chrome-web-store/assets/tile-440x280.png) e o [banner de 1400 × 560](chrome-web-store/assets/marquee-1400x560.png) estão em `chrome-web-store/assets/`. As peças promocionais são compartilhadas entre os idiomas. Os ícones de 32 e 64 pixels do Firefox estão em `firefox-addons/assets/`.
- As fontes vetoriais são [icon.svg](../art/icon.svg) e [promotion.svg](../art/promotion.svg). Para o bloco menor, use a região central do banner, com viewBox `130 0 440 280`. Para o ícone de 128 px, use viewBox `-16 -16 128 128` no SVG do ícone. Os demais tamanhos usam o viewBox original.

![Demonstração do comando e da aba em português](chrome-web-store/screenshots/pt-BR/3-detail.png)

As capturas vieram de Chrome 159 e Firefox 162 em perfis de teste. O menu nativo e a janela foram capturados separadamente e reunidos na posição original. O recorte do Firefox omite a barra de endereço de automação. A página de exemplo é uma demonstração local criada para o projeto. O destino é a [cartilha pública do Projeto Mangues da Amazônia](https://educacao.cemaden.gov.br/midiateca/bora-brincar-no-mangal/). A galeria mostra o comando e as abas sem reproduzir a capa da cartilha.

As capturas foram feitas antes do último refinamento do filtro em `drive.js`. O visual e a ação demonstrada permaneceram iguais e o clique foi repetido nos pacotes finais. A [matriz de testes](../docs/testing.md) separa essas verificações da revisão pelas lojas.
