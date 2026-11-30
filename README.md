# Sinistro Inteligente — demonstração

Protótipo web para explorar o acompanhamento de documentos em um processo de sinistro, com interfaces para segurado, corretora, seguradora e central de alertas.

**Escopo:** demonstração local de fluxo e interface. A análise de documentos é simulada por regras sobre o nome do arquivo; não utiliza um modelo de IA, OCR ou validação real de documentos.

## O que o projeto demonstra

- Backend em Python e Flask, com templates Jinja.
- Interface em HTML, CSS e JavaScript.
- Envio de arquivos para um endpoint e retorno de status em JSON.
- Acompanhamento de pendências e progresso.
- Persistência demonstrativa de status no `localStorage` do navegador.

## Executar localmente

Requer Python 3 e pip. No PowerShell, dentro da pasta do projeto:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m flask --app app run --host 127.0.0.1 --port 5000
```

Abra http://127.0.0.1:5000, use o identificador fictício `DEMO-001` e escolha um perfil. Para simular um documento inválido, use um arquivo fictício cujo nome contenha `blur` ou `ilegivel`.

## Como funciona

1. A tela inicial seleciona o perfil e o identificador do sinistro.
2. O Flask renderiza o painel correspondente.
3. O endpoint `/upload` recebe o arquivo e classifica seu nome como `ok` ou `bad`.
4. O navegador atualiza o progresso e armazena os estados localmente.

O endpoint recebe o conteúdo enviado, embora o salvamento em disco esteja desativado no código. Utilize somente arquivos fictícios, inclusive nos nomes.

## Estrutura

```text
app.py          Rotas Flask e regras da simulação
requirements.txt
templates/      Telas e estrutura compartilhada
static/css/     Estilos
static/js/      Interações e estado da demonstração
```

## Limitações e cuidados

- A seleção de perfil não implementa autenticação nem autorização.
- O estado no navegador não substitui uma base de dados ou trilha de auditoria.
- Não há integração real com seguradoras ou serviços de IA.
- Não use documentos pessoais, dados de clientes, credenciais ou informações internas.
- Execute apenas localmente; este protótipo não está preparado para exposição como serviço de produção.
- Referências visuais a marcas não comprovam vínculo ou endosso.

Veja [o guia de publicação segura](PUBLICACAO_SEGURA.md) antes de adicionar arquivos.
