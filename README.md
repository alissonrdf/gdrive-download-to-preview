[English](README.en.md) · [Privacidade](PRIVACY.md) · [Suporte](https://github.com/alissonrdf/gdrive-download-to-preview/issues)

# Prévia de links de download para Google Drive™

<img src="art/icon.svg" alt="Ícone de um olho com seta" width="72" align="right">

Confira um arquivo antes de baixá-lo. Clique com o botão direito em um link de download compatível e escolha **Visualizar no Google Drive**. Continue na página atual e abra a aba ao lado quando quiser ver o arquivo. O clique normal continua funcionando como antes.

**Versão 1.2.0 para computador** · Chrome 123+ · Firefox 142+ · Manifest V3

[Experimente em um arquivo público](docs/demo.md) · [Compatibilidade e limites](docs/testing.md) · [Novidades](CHANGELOG.md)

![Comando Visualizar no Google Drive no menu do Chrome sobre o link Baixar cartilha](store/chrome-web-store/screenshots/pt-BR/1-menu.png)

| A página continua ativa | Menu e abas em detalhe |
| --- | --- |
| ![Segunda aba em segundo plano no Firefox](store/firefox-addons/screenshots/pt-BR/2-tabs.png) | ![Comando e aba da prévia no Firefox](store/firefox-addons/screenshots/pt-BR/3-detail.png) |

A página de exemplo foi criada para a demonstração. A cartilha pública [Bora brincar no Mangal?](https://educacao.cemaden.gov.br/midiateca/bora-brincar-no-mangal/) é do Projeto Mangues da Amazônia.

## Links aceitos

| Endereço HTTPS | Uso |
| --- | --- |
| `drive.google.com/uc?id=ID&export=download` | Os parâmetros podem vir em outra ordem. |
| `drive.google.com/uc?id=ID` | O modo de download pode ser omitido. |
| `drive.usercontent.google.com/download?id=ID` | Aceita a chave de compartilhamento do arquivo. |
| `drive.google.com/open?id=ID` | Use para arquivos. O endereço não revela se o item é uma pasta. |

Também são aceitos caminhos com índice de conta como `/u/0/uc`, `/u/1/download` e `/u/0/open` nos respectivos domínios. O Drive escolhe a conta conforme a sessão do navegador.

```text
https://drive.google.com/uc?export=download&id=Exemplo_9&resourcekey=0-Ab
→ https://drive.google.com/file/d/Exemplo_9/view?resourcekey=0-Ab
```

O menu filtra o domínio, o caminho e a presença do parâmetro. A verificação final ocorre no clique. Um ID vazio, inválido ou duplicado não abre uma aba. Links explícitos de pastas, prévias já abertas e outros sites ficam de fora. O Google decide se o arquivo pode ser exibido e pode solicitar login.

## Instalar ou testar

A [ficha do Firefox Add-ons](https://addons.mozilla.org/pt-BR/firefox/addon/gdrive-download-to-preview/) pode oferecer uma versão anterior. Os ZIPs 1.2.0 são pacotes de envio sem assinatura. A disponibilidade da atualização depende das lojas.

Para testar a partir desta cópia, siga os comandos abaixo. Use um perfil de teste separado.

- **Chrome** — em `chrome://extensions`, ative o modo de desenvolvedor, escolha **Carregar sem compactação** e selecione `dist/chromium/unpacked`.
- **Firefox** — em `about:debugging#/runtime/this-firefox`, escolha **Carregar extensão temporária** e selecione `dist/firefox/unpacked/manifest.json`. A instalação termina ao reiniciar.
- **Edge, Brave, Opera e Vivaldi** — use o pacote Chromium. Confira os [testes por navegador](docs/testing.md) antes de contar com a compatibilidade.

## Permissão e privacidade

A única permissão de API, `contextMenus`, cria o comando e fornece o endereço selecionado. A conversão é local. Ao usar o comando, o navegador envia o ID e a chave de compartilhamento, se houver, ao Drive. O Firefox informa essa transmissão com `websiteContent`. A extensão não guarda links, não consulta histórico ou cookies e não usa telemetria, anúncios nem servidores próprios. Leia a [política de privacidade](PRIVACY.md).

## Desenvolvimento

Use Node.js 24 LTS e npm 11. Na raiz do projeto, execute

```sh
npm ci --ignore-scripts
npm run check
```

`npm test` executa os testes. `npm run build` gera os dois pacotes e o ZIP de fontes em `dist/`. O comando completo também verifica a formatação, executa ESLint e valida o Firefox com web-ext. Os hashes ficam em `dist/checksums/SHA256SUMS.txt`.

[Guia técnico e empacotamento](docs/development.md) · [Build em inglês](BUILD.md) · [Contribuir](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Histórico](docs/history.md) · [Materiais das lojas](store/README.md)

[Mozilla Public License 2.0](LICENSE.md). Projeto independente, sem afiliação com o Google. Google Drive é uma marca da Google LLC.
