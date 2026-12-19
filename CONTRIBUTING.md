# Contribuir

Para relatar um problema, abra uma [issue](https://github.com/alissonrdf/gdrive-download-to-preview/issues). Informe sistema, navegador e versão da extensão. Descreva o que aconteceu e o que esperava. Substitua o ID por `Exemplo_123` e remova chaves de compartilhamento, nomes, e-mails e capturas com dados pessoais. Para riscos de segurança, consulte [SECURITY.md](SECURITY.md).

## Preparar uma mudança

1. Parta de `master`, crie uma branch própria e siga [BUILD.md](BUILD.md). Use Node.js 24 LTS com npm 11.
2. Para alterar uma rota, inclua um caso positivo e outro negativo em `tests/drive.test.js`. Registre evidência pública do formato e confira os padrões do menu nos dois motores.
3. Mantenha a conversão independente de APIs de navegador. Atualize os três catálogos e as fichas correspondentes ao mudar textos.
4. Execute `npm run check` e siga o [roteiro de testes em navegador](docs/testing.md). Diferencie o que executou do que ficou pendente.
5. Abra um pull request explicando o comportamento observável e o resultado dos testes. Não inclua ZIPs, perfis, credenciais ou links privados.

Use commits pequenos como `fix: reject repeated file IDs`. Mudanças de versão devem atualizar `package.json` e o arquivo de trava juntos. As notas de versão, a política de privacidade e as fichas devem corresponder ao código distribuído.

## English

Start from master and follow [BUILD.md](BUILD.md). Include regression tests and reproduction steps with synthetic data. Never share file IDs, resource keys, cookies or browser profiles. Report sensitive issues as described in [SECURITY.md](SECURITY.md).
