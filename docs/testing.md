# Compatibilidade e relatório de testes

**Versão 1.2.0 · 19/12/2026 · Windows desktop**

O pacote Chromium pede a partir da versão 123 do Chrome e o pacote Mozilla pede Firefox 142. Foram testadas as versões abaixo, sem extrapolar o resultado para todas as intermediárias. Os perfis eram separados dos de uso pessoal.

## Testes reais

| Navegador | Resultado observado | Limite |
| --- | --- | --- |
| Chrome 159.0.8154.110 | 20/20 casos do menu. Prévia pública, três idiomas, reativação natural e persistência após reinício com instalação de desenvolvedor. | A instalação normal por **Carregar sem compactação** persistiu. O carregamento temporário por CDP precisou ser repetido. |
| Chrome for Testing 123.0.6312.122 | Menu, ícone, clique, destino, janela, índice e foco antes e após reiniciar com carregamento no lançamento. | Teste offline. A tentativa de navegação foi observada. |
| Firefox 162.0.1 | 35/35 casos e 48/48 variantes. Prévia pública, três idiomas, duas janelas, suspensão e substituição temporária da versão histórica. | A assinatura da versão definitiva e a atualização pelo AMO ainda não foram testadas. |
| Firefox 142.0 | 35/35 casos e 48/48 variantes. Reativação e reinstalação do complemento. | Matriz offline. Diagnóstico interno de suspensão descrito abaixo. |
| Edge 159.0.4402.55 | Clique real com URL, janela, posição e foco corretos. | Carregamento local com perfil isolado. |
| Brave 1.84.135 · Chromium 142 | Clique real, destino e posição corretos. O menu persistiu após reiniciar sem nova carga. | Sem teste de loja. |
| Opera GX 121.0.5600.81 · Chromium 137 | Clique real, destino e foco corretos. A aba de índice 2 ficou ao lado da origem de índice 1. | Testado no GX. Opera padrão não estava instalado. |
| Vivaldi | Compatibilidade prevista pelo [carregamento de extensões Chromium](https://help.vivaldi.com/desktop/appearance-customization/extensions/). | Não encontrado nos locais de instalação e registro. Não testado. A [instalação independente](https://help.vivaldi.com/desktop/install-update/standalone-version-of-vivaldi/) exige aceite do titular. |

O Firefox Developer Edition 85 encontrado no computador é anterior ao mínimo. As duas versões atuais usadas para testar o Firefox vieram de distribuições oficiais extraídas separadamente.

### O que foi medido

- **Chrome 159** — nove conversões, quatro cliques sem efeito em entradas inválidas e sete casos sem opção no menu. As verificações incluíram o índice da conta, parâmetros codificados, `resourcekey`, descarte do fragmento e nomes parecidos com `id`. A aba ficou na mesma janela, à direita da origem e sem foco. Após aproximadamente 30,15 s de inatividade, o clique iniciou um novo service worker e abriu a prévia.
- **Firefox 142 e 162, por versão** — 14 conversões, 11 menus ausentes e dez cliques ignorados. Uma bateria parcialmente sobreposta cobriu as 48 combinações de três rotas, com e sem conta numérica, quatro grafias do nome do parâmetro e duas posições na consulta. As 48 preservaram a chave e descartaram o fragmento. A página de eventos parou após aproximadamente 30,13 s no 142 e 30,06 s no 162 e foi reativada pelo comando. O teste com duas janelas no 162 manteve a primeira intacta e inseriu a prévia após a aba central da segunda.
- **Diagnóstico do Firefox 142** — o módulo interno ConduitsChild registrou `sendRemoveListener on closed conduit` ao suspender. O mesmo ocorreu em um complemento de controle com apenas dois listeners vazios. Não houve falha de clique nem o mesmo registro no 162.
- **Rede e privacidade** — os ensaios com parâmetros artificiais observaram o destino sem enviar esses links ao Google. Os ensaios online usaram o [arquivo público](demo.md) e confirmaram separadamente a abertura real. O Firefox informou apenas `contextMenus`, nenhuma origem e a declaração de dados `websiteContent`. O Chromium informou apenas `contextMenus`.

### Instalação, atualização e reinicialização

No Firefox 162, a instalação persistente do XPI anterior, 1.1.1resigned1, sobreviveu ao reinício. A instalação temporária da 1.2.0 com o mesmo GUID substituiu o menu antigo por um único novo item. Ao reiniciar, voltou a versão anterior. Recarregar a temporária restaurou o novo menu. Isso exercita a troca com o GUID real. A atualização assinada e a tela de consentimento da loja exigem outro teste.

No Chrome 159, a instalação pelo seletor de pastas de extensões no perfil descartável sobreviveu ao encerramento e à abertura de outro processo. Um clique iniciou o worker e abriu a aba esperada. Um ensaio separado simulou a mudança de versão 1.1.9 para 1.2.0 reutilizando caminho e ID de desenvolvimento. Ambas eram cópias do código novo, uma com o campo version alterado. O teste não reproduziu uma migração pelo canal da Chrome Web Store.

As galerias mostram os testes anteriores à ampliação do filtro. O único arquivo de execução alterado depois foi `drive.js`. Os fluxos demonstrados passaram novamente com os pacotes finais.

## Testes automatizados e simulações

`npm run check` passou em 80 testes. Foram 71 entradas de URL, cinco verificações de manifestos, imagens e idiomas e quatro ensaios com APIs simuladas. Os testes de integração simulam instalação e atualização, registro único do menu, recarregamento do contexto, clique, janela desconhecida, ausência de índice, erros de callback, exceções e rejeições. As mensagens verificadas não contêm endereços.

ESLint e Prettier passaram. web-ext lint terminou com zero erros, avisos e observações. A auditoria npm não encontrou vulnerabilidades no arquivo de trava usado na revisão. O npm ainda aponta dependências transitivas descontinuadas no web-ext. Nenhuma delas é distribuída na extensão.

O build releu e comparou os bytes dos três arquivos ZIP. A extração das 28 entradas do pacote de fontes em outra pasta, seguida de instalação limpa e build com fuso horário diferente, reproduziu os três SHA-256. Os dois ZIPs de extensão contêm 14 arquivos cada.

| Arquivo 1.2.0 | SHA-256 |
| --- | --- |
| Chromium | `cd42a752825d83b313868f4ede77dd5ce7077645b7fbf4ec2c48265bda0af85c` |
| Firefox | `ee82538a87ba3745357fcd562f855d55f5e7b6fdd520160a643433de6125b6f7` |
| Fontes | `4fb5fe4af3acdf847f57b03abd183e98291e34e5534cda47247e1b84fd1e9504` |

## Como repetir manualmente

1. Gere os arquivos com [BUILD.md](../BUILD.md). Crie um perfil descartável e carregue a extensão seguindo o [README](../README.md#instalar-ou-testar).
2. Abra a [demonstração](demo.md) entre duas abas. Use o botão direito. Confirme um único comando no idioma esperado, o ícone e a abertura ao lado sem alterar a aba ativa.
3. Repita em outra janela, com o mesmo arquivo. Confira o destino, a janela e a permanência do foco. No teste negativo, o exemplo externo e a prévia não devem mostrar o comando. Um ID duplicado não deve abrir aba.
4. Feche os inspetores do background. Espere o navegador encerrar o contexto inativo e use o menu novamente. Confirme um só item e uma só aba nova.
5. Desative e reative a extensão. Reinicie o navegador. No Firefox, recarregue a instalação temporária. Repita a verificação.
6. Após aprovação das lojas, valide em perfis limpos e em perfis com a versão anterior oficial, comparando IDs, avisos, permissões, atualização, persistência e o clique. Não use arquivos pessoais ao enviar evidências.

Para falhas, informe as versões e o procedimento em [Issues](https://github.com/alissonrdf/gdrive-download-to-preview/issues), sem dados privados.
