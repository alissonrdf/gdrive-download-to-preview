# Firefox Add-ons · pt-BR · 1.2.0

## Nome

Prévia de links de download para Google Drive™

## Descrição curta

Clique com o botão direito em um link de download do Google Drive e abra a prévia em outra aba sem sair da página.

## Descrição completa

Quer conferir um arquivo antes de baixá-lo? Clique com o botão direito em um link de download compatível com o Google Drive™ e escolha “Visualizar no Google Drive”. A página atual continua ativa. Quando quiser, mude para a nova aba para conferir o arquivo.

A extensão cria o endereço da prévia no seu navegador. Ao usar o comando, o navegador envia ao Drive o identificador do arquivo e, se houver, a chave de compartilhamento do link. A extensão não guarda esses dados nem os envia ao desenvolvedor.

O clique normal continua funcionando como antes. A opção reconhece links HTTPS dos tipos /uc, /download e /open com identificador do arquivo. Ignora endereços explícitos de pastas e prévias. Use /open apenas com arquivos, pois esse formato não indica o tipo de item.

A prévia depende do formato do arquivo e das permissões de acesso. O Drive pode pedir que você faça login ou solicite acesso.

Esta é uma extensão independente, sem afiliação com o Google. Google Drive é uma marca da Google LLC. O uso da marca está sujeito às diretrizes de permissões do Google.

[Política de privacidade](https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/PRIVACY.md#portugu%C3%AAs-do-brasil)

## Propósito único

Abrir a prévia de um arquivo no Google Drive em uma nova aba quando o usuário escolhe o comando de visualização no menu do link de download.

## Justificativa de contextMenus

A permissão contextMenus adiciona “Visualizar no Google Drive” ao menu de links compatíveis e fornece o endereço selecionado ao comando. Isso permite criar o link da prévia sem injetar código nas páginas nem solicitar acesso aos sites.

## Uso de dados para revisão

O link selecionado é processado localmente. Com a ação do usuário, o navegador acessa drive.google.com por HTTPS usando o identificador do arquivo e a chave de compartilhamento, se houver. A extensão não consulta o histórico, não armazena o endereço, não usa telemetria e não executa código remoto. No Firefox, a declaração websiteContent corresponde às partes do link usadas nessa navegação. A extensão não lê o conteúdo do arquivo.

## Notas da versão 1.2.0

A versão 1.2.0 migra para o Manifest V3, limita o menu a formatos de link do Drive, preserva a chave de compartilhamento e ignora identificadores inválidos ou repetidos. A prévia abre na janela de origem sem tirar o foco da aba atual. Há novos ícones e traduções para português do Brasil, inglês e espanhol. A extensão agora pede apenas a permissão de menu de contexto.

## Instruções para revisores

1. Com a extensão instalada, abra https://github.com/alissonrdf/gdrive-download-to-preview/blob/master/docs/demo.md em uma aba comum. O teste dispensa credenciais.
2. Clique com o botão direito no link de download do arquivo público. Escolha “Visualizar no Google Drive”. A aba original deve continuar ativa e a nova deve abrir ao lado, na mesma janela.
3. Mude para a nova aba. O endereço inicial da prévia é `https://drive.google.com/file/d/ID/view`, com o ID do arquivo. Se houver uma chave válida, a URL preserva resourcekey. O Drive controla redirecionamentos e acesso.
4. Repita com o link externo. O comando deve estar ausente. Um link com dois parâmetros id não deve abrir aba, mesmo que o menu apareça.

## Legendas das capturas

1. Clique com o botão direito no link de download e escolha “Visualizar no Google Drive”.
2. A nova aba abre em segundo plano ao lado da página atual.
3. Detalhe do comando e da aba de prévia, que você pode abrir quando quiser.
