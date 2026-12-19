# Desenvolvimento e empacotamento

## Preparação

Use uma cópia limpa do repositório e Node.js 24 LTS com npm 11. As ferramentas são locais. O arquivo de trava fixa a árvore. `npm ci --ignore-scripts` baixa as dependências sem executar scripts de instalação.

| Comando | Resultado |
| --- | --- |
| `npm test` | Testes do conversor, APIs simuladas, manifestos, ícones e idiomas |
| `npm run lint` | ESLint e verificação de formatação com Prettier |
| `npm run build` | Duas árvores carregáveis, dois ZIPs para envio, um ZIP de fontes e SHA-256 |
| `npm run check` | Verificações acima e web-ext lint no Firefox, com avisos tratados como falhas |
| `npm audit` | Consulta separada a avisos de dependências do npm |

O passo a passo para carregar os pacotes e testar o ciclo de vida está em [Testes](testing.md). O arquivo [BUILD.md](../BUILD.md) acompanha as fontes para a Mozilla.

## Arquitetura

- `src/drive.js` contém `previewUrl`, uma função pura que devolve uma string HTTPS ou `null`. Exporta também os padrões usados pelo menu.
- `src/menu.js` recebe as APIs nativas. O comando usa `info.linkUrl`, a janela e o índice fornecidos no evento. O valor ativo é sempre falso. Sem janela válida, ignora o evento. Sem índice, deixa o navegador posicionar a aba. Fechar a janela durante o clique pode impedir a abertura.
- `src/background.js` registra listeners no carregamento do módulo. O Chromium usa service worker. O Firefox usa scripts de background não persistentes. Os arquivos JavaScript são os mesmos, sem transpilar. Os manifestos juntam `manifests/common.json`, a versão de `package.json` e as configurações de cada navegador.
- `src/_locales` contém inglês como padrão, português brasileiro e espanhol. Os arquivos declaram nome, descrição e título do menu. Os diagnósticos no console são internos e constantes.

### Eventos e compatibilidade

A [documentação do Chrome](https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle) e a [do Firefox](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/menus/create) orientam a criar o menu em `onInstalled`. O navegador conserva o item quando encerra o contexto. Um novo carregamento registra imediatamente o listener de clique. Instalações e atualizações removem apenas os itens da própria extensão antes de criar seu comando com ID estável. O Firefox recebe ícones próprios quando expõe `runtime.getBrowserInfo`. O Chromium usa o ícone do manifesto.

O módulo usa `globalThis.browser ?? globalThis.chrome`. [removeAll](https://developer.chrome.com/docs/extensions/reference/api/contextMenus#method-removeAll) oferece Promise desde o Chrome 123. [tabs.create](https://developer.chrome.com/docs/extensions/reference/api/tabs#method-create) também é assíncrono. A criação do menu devolve um ID e exige callback para ler `runtime.lastError`. Falhas síncronas e rejeições produzem avisos fixos, sem mensagens brutas, URLs ou dados do arquivo. Essas operações dispensam a biblioteca WebExtension Polyfill de 2018.

A escolha de [scripts de background distintos no manifesto](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/background) evita propriedades de outro motor. O mínimo Firefox 142 atende à [declaração de dados](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/) sem o aviso de versão mínima do validador para Android. O alvo de testes e distribuição é desktop.

### Endereços

Os [padrões de alvo](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Match_patterns) incluem a consulta. Cobrem três pares exatos de domínio e caminho, com e sem `/u/*`, procurando `id` no começo ou depois de `&`. As quatro grafias possíveis de percent-encoding do nome também funcionam. Um curinga pode casar com texto não numérico e não expressa a unicidade dos parâmetros. O clique realiza a validação definitiva.

1. Verifica a string recebida, inclusive protocolo HTTPS, ausência de credenciais, espaços, barras invertidas e porta diferente de 443. Confere o caminho original para rejeitar segmentos simplificados pelo parser. Um navegador pode entregar um endereço já normalizado.
2. Usa `URL` e verifica a origem e o caminho sem o prefixo opcional de conta numérica. Os pares são `drive.google.com/uc`, `drive.google.com/open` e `drive.usercontent.google.com/download`.
3. Lê `URLSearchParams.getAll` sem segunda decodificação. Exige um único `id`, no máximo uma `resourcekey` e no máximo um `export`, que precisa valer `download` quando presente. ID e chave aceitam letras ASCII, dígitos, hífen e sublinhado, com pelo menos um caractere. São identificadores opacos. O teste sintático não comprova existência ou acesso.
4. Monta `https://drive.google.com/file/d/ID/view`, preservando a [chave de compartilhamento](https://developers.google.com/workspace/drive/api/guides/resource-keys) pela API de consulta. Descarta fragmentos e parâmetros como `confirm`, `authuser` e `uuid`. A sessão no Drive determina a conta.

Os testes públicos por HEAD em 19/12/2026 observaram redirecionamento de `/uc` ao host de conteúdo, resposta de download em `/download` e redirecionamento de `/open` à prévia do PDF. Variantes com `/u/0/` e `/u/1/` voltaram à rota sem o prefixo. Já `drive.google.com/download`, `/drive/u/0/uc` e `/uc/` retornaram 404. A documentação do Drive descreve [webContentLink e exportações](https://developers.google.com/workspace/drive/api/guides/manage-downloads). Essas observações podem mudar. Não há suporte a exportações de documentos, pastas explícitas, links encurtados ou APIs autenticadas.

### Privacidade

A única permissão de API é `contextMenus`. Criar uma aba com [tabs](https://developer.chrome.com/docs/extensions/reference/api/tabs#permissions) não exige permissão para ler propriedades sensíveis de abas. A extensão não injeta scripts, consulta a rede, armazena URLs nem lê o conteúdo da página. A navegação pedida ao navegador transmite o identificador e a eventual chave ao Drive, motivo da declaração conservadora `websiteContent`. A [política](../PRIVACY.md) explica a diferença entre essa navegação e a retenção de dados.

## Empacotamento e revisão

O build usa uma lista explícita de entradas e relê cada ZIP, comparando nomes e bytes. Cada arquivo para loja contém 14 entradas, com o manifesto na raiz. Os PNGs já rasterizados ficam no Git. A fonte do ícone é [art/icon.svg](../art/icon.svg). No ícone de 128 px o desenho ocupa 96 px centrais. Os tamanhos 256 e 512 ficam fora da extensão.

Use `dist/chromium` e `dist/firefox` para os pacotes, `dist/source` para as fontes e `dist/checksums/SHA256SUMS.txt` para conferência. Em Linux, entre em dist e rode `sha256sum -c checksums/SHA256SUMS.txt`. Em PowerShell, use `Get-FileHash dist/*/*.zip`. A assinatura da Mozilla altera o arquivo, portanto exige um hash separado.

O projeto usa fflate apenas no build, ESLint, Prettier e web-ext apenas em desenvolvimento. Os overrides de minimatch e css-what corrigem avisos em dependências indiretas do web-ext. Reavalie-os a cada atualização. Acompanhe a descontinuação de dependências transitivas pelo Dependabot e por `npm audit`.

### GitHub

A integração contínua verifica pull requests para master e pushes nas branches de desenvolvimento e principal. Repete o build, compara hashes e testa a integridade dos três ZIPs. O job de validação só lê o conteúdo do repositório.

Para uma versão aprovada, atualize a versão, as notas em [RELEASE.md](RELEASE.md) e as fichas. Somente um push em master do repositório oficial com o marcador literal `[draft release]` na mensagem do commit final solicita a geração de rascunho. Esse job baixa os artefatos validados, verifica os hashes, cria uma tag nova e anexa os arquivos a um rascunho. O arquivo SHA256SUMS.txt do rascunho usa nomes sem subpastas. Não reutilize uma tag existente. Se o envio falhar após criar a tag, confira o commit da tag e termine o rascunho sem movê-la. Nenhum workflow envia pacotes a lojas.
