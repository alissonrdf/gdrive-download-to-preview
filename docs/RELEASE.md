# Versão 1.2.0

Clique com o botão direito em um link de download compatível e escolha **Visualizar no Google Drive**. A prévia abre em outra aba e a página atual continua ativa.

- Manifest V3 para Chrome 123+ e Firefox 142+ no computador.
- Menu restrito a links do Drive com identificador de arquivo. A conversão preserva a chave de compartilhamento e recusa IDs ausentes, inválidos ou repetidos.
- Uma única permissão de API, `contextMenus`. Sem polyfill, telemetria ou serviços próprios.
- Novo ícone e textos em português do Brasil, inglês e espanhol.

A abertura da prévia envia o ID e a chave, quando presente, ao Google. A permissão de acesso e a disponibilidade da prévia continuam sob controle do Drive. Consulte a [política de privacidade](https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/PRIVACY.md).

## Arquivos para revisão

Os ZIPs `chromium` e `firefox` são pacotes de envio sem assinatura das lojas. O ZIP `source` inclui os arquivos de compilação e as instruções em inglês. Confira os três arquivos com `sha256sum -c SHA256SUMS.txt` na pasta de download. Não há publicação automática nas lojas.

[Como testar](https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/docs/demo.md) · [Suporte](https://github.com/alissonrdf/gdrive-download-to-preview/issues)

Projeto independente. Google Drive é uma marca da Google LLC.
