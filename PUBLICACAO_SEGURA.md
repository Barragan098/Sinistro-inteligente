# Publicação segura no GitHub

Este guia se aplica a demonstrações públicas. Use apenas código que você pode compartilhar e dados explicitamente fictícios.

## Antes de preparar um commit

- Mantenha senhas e tokens fora do código, em variáveis de ambiente locais.
- Não inclua documentos pessoais, planilhas de clientes, prints de sistemas privados, cookies, sessões de navegador ou arquivos de configuração reais.
- Verifique também nomes de arquivos, URLs, comentários e exemplos.
- Evite ZIPs: eles dificultam a revisão e podem incluir arquivos esquecidos.
- O `.gitignore` não remove arquivos já versionados nem apaga o histórico.

## Adicione arquivos individualmente

Execute os comandos na pasta do repositório. Exemplo para publicar apenas documentação:

```powershell
git status --short
git add README.md .gitignore
git diff --cached --name-only
git diff --cached
```

Leia o diff inteiro. Se houver dúvida sobre um arquivo, não o publique. Só depois da revisão:

```powershell
git commit -m "docs: improve project documentation"
git push
```

## Verificação complementar

Antes de publicar código, use um detector de segredos, como Gitleaks, tanto nos arquivos quanto no histórico Git. A revisão manual continua necessária para dados de clientes, informações internas e documentos pessoais que os detectores podem não reconhecer.

Se uma credencial já tiver sido publicada, removê-la no próximo commit não basta: revogue ou substitua a credencial no serviço de origem e avalie a limpeza do histórico. Não reproduza o valor em issues, logs ou relatórios.

## Demonstrações

Prefira dados sintéticos criados do zero. Nunca copie uma base real e apenas altere alguns nomes. Uma demonstração não deve exigir credenciais de sistemas privados.
