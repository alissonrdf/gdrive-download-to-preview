# Atualizar a extensão no Firefox Add-ons

**Versão 1.2.0 · Firefox para computador a partir da versão 142.** O ZIP local é um pacote de envio sem assinatura. A assinatura de distribuição cabe à Mozilla. Esta atualização deve usar a [ficha existente no AMO](https://addons.mozilla.org/pt-BR/firefox/addon/gdrive-download-to-preview/).

[Português do Brasil](pt-BR/listing.md) · [English](en/listing.md) · [Español](es/listing.md)

## Identidade e pacote

| Campo | Valor |
| --- | --- |
| Identificador Gecko | `{9b03a36c-1031-42d8-9053-a7a54cb6413a}` |
| Endereço da ficha | Manter o identificador de URL `gdrive-download-to-preview` |
| Canal | Listado publicamente no AMO, como a versão anterior |
| Arquivo para envio | `dist/firefox/gdrive-download-to-preview-1.2.0-firefox.zip` |
| Licença existente | [Mozilla Public License 2.0](../../LICENSE.md) |
| Categoria recomendada | [Download Management](https://addons.mozilla.org/en-US/firefox/extensions/category/download-management/). A prévia ajuda a decidir se vale a pena baixar o arquivo. Uma categoria basta. |
| Página inicial | <https://github.com/alissonrdf/gdrive-download-to-preview> |
| Suporte | <https://github.com/alissonrdf/gdrive-download-to-preview/issues> |
| Política de privacidade | <https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/PRIVACY.md> |

A [API pública do AMO](https://addons.mozilla.org/api/v5/addons/addon/gdrive-download-to-preview/) indicava `1.1.1resigned1` antes desta atualização. O número 1.2.0 avança a segunda parte da versão. Confira novamente a última versão no painel antes de enviar. O [ID no manifesto](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/browser_specific_settings) vincula a extensão às instalações existentes. A loja gerencia [atualizações automáticas](https://extensionworkshop.com/documentation/manage/updating-your-extension/) sem `update_url` próprio.

## Revisão técnica

1. Em uma cópia limpa da versão, execute `npm ci --ignore-scripts` e `npm run check` na raiz. Confira o resultado do `web-ext lint` e compare o SHA-256 do ZIP com o registro em `dist/checksums/`.
2. Confira se o ZIP tem `manifest.json` na raiz. Carregue `dist/firefox/unpacked/manifest.json` temporariamente em `about:debugging` com um perfil de teste. Siga as instruções da [ficha em inglês](en/listing.md). O navegador deve abrir uma nova aba ao escolher o comando, mantendo o foco na aba original.
3. Separe `gdrive-download-to-preview-1.2.0-source.zip` para o campo de código-fonte. A Mozilla pede [fontes e passos de compilação](https://extensionworkshop.com/documentation/publish/source-code-submission/) para arquivos que passam por pré-processamento, mesmo com ferramentas próprias. Confira a versão do Node.js, as instruções de reprodução, `package-lock.json`, os scripts, os manifestos, os ícones e as fontes legíveis. Exclua credenciais, perfis de teste, `node_modules` e `.git`.
4. Confira a [página de demonstração](../../docs/demo.md) pelo link público indicado para os revisores. O teste deve funcionar sem compartilhar dados pessoais. O Drive controla a disponibilidade da prévia.

## Privacidade e consentimento

A permissão de API é apenas `contextMenus`. O campo `browser_specific_settings.gecko.data_collection_permissions.required` declara `websiteContent`. A [classificação da Mozilla](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/) inclui links nessa categoria e cobre dados processados fora do navegador.

A extensão usa localmente o endereço do link selecionado. Ao escolher o comando de prévia, o usuário pede que o navegador envie ao Drive, por HTTPS, o identificador do arquivo e a chave de compartilhamento, quando presente. O desenvolvedor não recebe esses valores. A declaração descreve essa navegação. Ela não concede acesso geral às páginas. A extensão não pesquisa o histórico, não lê o arquivo nem envia métricas.

As versões compatíveis usam o [consentimento integrado do Firefox](https://extensionworkshop.com/documentation/publish/add-on-policies/). Ao atualizar, usuários podem receber um aviso sobre o tipo de dado declarado. Confira o texto em **Permissões e dados** em `about:addons`. A ficha deve explicar por que o Drive recebe esses elementos do link mesmo sem coleta pelo desenvolvedor. Mantenha o link para [PRIVACY.md](../../PRIVACY.md) e, se o painel oferecer campo de política, copie ali a seção do idioma correspondente.

## Ficha, envio e assinatura

- [ ] Acesse o [Developer Hub](https://addons.mozilla.org/developers/) com a conta responsável pelo item e confira a [autenticação em dois fatores](https://blog.mozilla.org/addons/2021/03/11/two-factor-authentication-required-for-extension-developers/). Cabe ao titular revisar e aceitar os termos aplicáveis. Alterações na ficha podem aparecer publicamente ao salvar.
- [ ] Confira as descrições, os resumos de até 250 caracteres, as notas da versão e as legendas em português do Brasil, inglês e espanhol. Preserve o idioma padrão da ficha, português do Brasil. Substitua a página inicial antiga, terminada em `gdrive-download-to-view`, e indique o canal de suporte acima.
- [ ] Use os ícones PNG de 32 e 64 pixels de `assets/`. Escolha **um conjunto** de capturas de `screenshots/` para todos os idiomas e associe as legendas traduzidas a cada imagem correspondente. A [orientação do AMO](https://extensionworkshop.com/documentation/develop/create-an-appealing-listing/) recomenda 1280 × 800 e pouco texto sobreposto.
- [ ] Selecione somente o Firefox para computador. Confira a compatibilidade mínima e mantenha a licença do projeto.
- [ ] Com autorização de publicação, abra **My Add-ons → Upload New Version** no item existente. Envie o ZIP do Firefox para [validação](https://extensionworkshop.com/documentation/publish/submitting-an-add-on/) no canal listado, anexe as fontes no campo próprio e preencha as notas de revisão com as instruções em inglês. A extensão dispensa conta de teste. Confira todos os avisos antes de finalizar.
- [ ] Acompanhe o painel e as mensagens da Mozilla. O envio no canal listado pode resultar em publicação após a [validação e assinatura](https://extensionworkshop.com/documentation/publish/signing-and-distribution-overview/). A revisão manual pode ocorrer também depois disso.
- [ ] Quando a versão estiver disponível, confirme o ID e o número da versão, baixe o XPI assinado e registre seu próprio SHA-256 separado do ZIP local. Teste a instalação e a atualização pelo AMO em perfis isolados.
