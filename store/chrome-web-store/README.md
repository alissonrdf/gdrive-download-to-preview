# Atualizar a extensão na Chrome Web Store

**Versão 1.2.0 · Chrome para computador a partir da versão 123.** Este roteiro prepara a atualização do item `inmliominicdplnifakamlaapbmicmin`. A conclusão dos testes locais não significa que a loja aprovou o pacote.

[Português do Brasil](pt-BR/listing.md) · [English](en/listing.md) · [Español](es/listing.md)

## Antes do envio

- [ ] Acesse o [painel do desenvolvedor](https://chrome.google.com/webstore/devconsole) com a conta proprietária. Em **Account**, confira o nome de exibição, cadastre o e-mail de contato e conclua a verificação pelo link enviado pelo Google. O endereço pode aparecer na ficha pública. Consulte a [configuração da conta](https://developer.chrome.com/docs/webstore/set-up-account).
- [ ] Confirme a [verificação em duas etapas](https://developer.chrome.com/docs/webstore/program-policies/policies) e revise pessoalmente o [enquadramento como comerciante ou não comerciante](https://developer.chrome.com/docs/webstore/program-policies/trader-verification-faq). A gratuidade do produto não determina esse enquadramento.
- [ ] Selecione o **item existente** pelo ID. Confira se há um rascunho mais recente e preserve seus textos antes de substituí-lo. A versão 1.2.0 supera a 1.1.1 recuperada. Se o painel exigir versão maior, incremente a versão no projeto, gere novos pacotes e repita a validação.
- [ ] Compare o SHA-256 do ZIP com o registro em `dist/checksums/`. Em **Package → Upload new package**, use `dist/chromium/gdrive-download-to-preview-1.2.0-chromium.zip`. O manifesto V3 fica na raiz do ZIP. A [atualização pelo mesmo item](https://developer.chrome.com/docs/webstore/update) mantém o ID da loja. O ID de uma instalação local descompactada pode ser diferente.

## Ficha e imagens

Em **Store listing**, use os blocos de descrição completa dos três arquivos acima. Confira se [nome](https://developer.chrome.com/docs/extensions/reference/manifest/name) e [descrição curta](https://developer.chrome.com/docs/extensions/reference/manifest/description) foram lidos do pacote em cada idioma. Os limites são 75 e 132 caracteres, respectivamente. As notas de versão podem ser usadas no histórico de mudanças. Os demais blocos da ficha auxiliam a revisão.

| Campo | Conteúdo |
| --- | --- |
| Categoria | **Functionality & UI**. A extensão acrescenta um comando ao menu do navegador. [Critérios de categorias](https://developer.chrome.com/docs/webstore/best-practices) |
| Página inicial | <https://github.com/alissonrdf/gdrive-download-to-preview> |
| Suporte | <https://github.com/alissonrdf/gdrive-download-to-preview/issues> |
| Política de privacidade | <https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/PRIVACY.md> |
| Ícone | PNG de 128 × 128 em `assets/`, também presente no ZIP |
| Capturas | Em `screenshots/`, use as demonstrações correspondentes ao idioma, em ordem. Envie entre 1 e 5 capturas por idioma, de preferência em 1280 × 800. |
| Promoção | Use o bloco de 440 × 280 e o banner de 1400 × 560 em `assets/`. São compartilhados entre os idiomas. |

A [orientação para imagens](https://developer.chrome.com/docs/webstore/images) pede ícone e ao menos uma captura e recomenda peças promocionais. Confira a legibilidade em miniatura, as capturas sem dados privados e a atribuição da marca nas descrições. A [orientação de marca](https://developer.chrome.com/docs/webstore/branding) permite indicar compatibilidade. Não sugira que o produto pertence ao Google.

## Práticas de privacidade

Em **Privacy practices**, use os blocos de propósito único e justificativa de `contextMenus` da [ficha em inglês](en/listing.md) ou da tradução desejada. Segundo o [guia de preenchimento](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy), as permissões devem refletir o pacote enviado.

| Campo | Orientação para a versão 1.2.0 |
| --- | --- |
| Propósito único | Abrir no Drive a prévia do arquivo escolhido pelo menu de um link de download. |
| Permissões | Apenas `contextMenus`. Se o painel ainda pedir justificativa de `activeTab`, confira a versão do pacote e aguarde o fim da análise. Se persistir, verifique o manifesto que o painel exibe antes de prosseguir. |
| Código remoto | Selecione **Não**. Todo o JavaScript da extensão está no ZIP. A aba do Drive é uma página da web aberta por solicitação do usuário. |
| Dados tratados | A classificação técnica sugerida é **Website content** (conteúdo de sites), pelo endereço do link escolhido. Informe que o navegador envia ao Drive o ID do arquivo e a eventual chave de compartilhamento ao abrir a prévia. |
| Histórico e demais categorias | A extensão não consulta a lista de páginas visitadas nem monitora cliques. Também não lê cookies, credenciais, arquivos ou dados pessoais de conta. Confira as definições do painel para o uso pontual de uma URL, sem confundir a chave do link com uma senha de usuário. |
| Política | Use o endereço público acima. Confirme que o arquivo está acessível sem login e a um clique da página inicial. |
| Certificações | O titular deve conferir e aceitar pessoalmente, se aplicáveis, os compromissos sobre transferências, uso restrito ao propósito declarado, publicidade e crédito. |

O Google inclui URLs com que o usuário interage no conceito de atividade de navegação e pede transparência mesmo para processamento local. Evite declarar ausência de tratamento apenas porque o desenvolvedor não recebe dados. Confira a [FAQ de dados](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), os [limites de uso](https://developer.chrome.com/docs/webstore/program-policies/limited-use) e o conteúdo de [PRIVACY.md](../../PRIVACY.md). O titular deve revisar a declaração pública de uso limitado e a classificação proposta antes de certificar o item.

## Revisão e publicação

- [ ] Abra a [página de demonstração](../../docs/demo.md) pelo endereço público indicado na ficha. Teste o menu em uma instalação limpa, sem credenciais pessoais. Em **Test instructions**, copie as instruções para revisão em inglês se o campo estiver disponível. Essa [etapa é opcional](https://developer.chrome.com/docs/webstore/cws-dashboard-test-instructions).
- [ ] Em **Distribution**, confirme público, regiões e ausência de compras internas. Confira as traduções, capturas e dados de suporte na prévia da loja.
- [ ] Mantenha o rascunho sem envio até haver autorização específica. Ao enviar para revisão, desmarque a publicação automática para manter a decisão de lançamento separada. A [publicação adiada](https://developer.chrome.com/docs/webstore/update) tem prazo de até 30 dias após a aprovação. Verifique a data exibida pelo painel.
- [ ] Após a liberação autorizada, confira a versão pública, o ID e o funcionamento tanto em uma nova instalação quanto na atualização de uma instalação existente.
