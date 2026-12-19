# Origem da versão 1.2.0

O desenvolvimento partiu de [master em f15a10a](https://github.com/alissonrdf/gdrive-download-to-preview/tree/f15a10aa67ced069ce5a40282a046b52ffd9e694), com licença [MPL 2.0](../LICENSE.md). A versão 1.2.0 avança o componente menor e supera todas as versões públicas e locais observadas. Os formatos numéricos são aceitos pelo [Chrome](https://developer.chrome.com/docs/extensions/reference/manifest/version) e pelo [Firefox](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/version). O painel privado do Chrome ainda precisa confirmar a versão do rascunho.

| Material MV2 | Diferenças verificadas em relação ao GitHub 1.1.0 |
| --- | --- |
| XPI 1.0.0 | Sem polyfill. Declara ícones 48/96, usa 16/32 no menu. Inclui README e metadados de assinatura. O ID do menu terminava em `-view`. |
| Árvore histórica local 1.1, db905cb | Nome antigo do menu e README próprio. O manifesto chama `browser-polyfil.js`, mas o arquivo contém dois “l”. Os cinco PNG e o polyfill são idênticos. |
| XPI 1.1.0 do antigo README | Manifesto, scripts e ícones idênticos byte por byte. O hash integral coincide com o [histórico da Mozilla](https://addons.mozilla.org/api/v5/addons/addon/gdrive-download-to-preview/versions/). |
| CRX 1.1.1 | Descrição menor, versão, update_url e metadados do Chrome. Mesmos dois scripts e cinco PNG. |
| [XPI 1.1.1resigned1](https://addons.mozilla.org/firefox/downloads/file/4276445/gdrive_download_to_preview-1.1.1resigned1.xpi) | Mesmos dois scripts e cinco PNG. Manifesto com versão e GUID da Mozilla, metadados de assinatura incluindo COSE. SHA-256 conferido com a [API do AMO](https://addons.mozilla.org/api/v5/addons/addon/gdrive-download-to-preview/). |

Todos usavam a URL antiga do projeto, activeTab e contextMenus. A lógica aceitava o domínio como substring e procurava `id=` sem delimitar o nome. Um link sem correspondência podia interromper o clique. A partir de 1.1 o polyfill traz a identificação 0.3.1 de 21/08/2018. Na versão atual as APIs nativas cobrem as operações utilizadas.

## SHA-256 dos arquivos originais

| Pacote | SHA-256 |
| --- | --- |
| Firefox 1.0.0 | `4cc7af6c0948a44df119322f46da83f4737e1e67f1412b75d46b2316bcc718ab` |
| Firefox 1.1.0 | `54e3a44b7b14c5c73a5486a8f85d267ba17cf2de77ad79e0e06b91b839d7d378` |
| Chrome 1.1.1 | `c5b9f77bf904e6e78213750b1836402028a2d4072f07a20260c1c2946a2b2b57` |
| Firefox 1.1.1resigned1 | `a4616b717d67c073b3335fc11b071896b1a8c9dbb46131810b2d5c009736ee17` |

A comparação usou bytes descompactados e CRC. Não constitui validação criptográfica das assinaturas. Cópias dos pacotes e dos históricos Git ficaram fora da distribuição e do repositório público.

Use sempre a ficha Chrome `inmliominicdplnifakamlaapbmicmin` e o GUID Gecko `{9b03a36c-1031-42d8-9053-a7a54cb6413a}`. O ID do menu é interno e independente desses identificadores.
