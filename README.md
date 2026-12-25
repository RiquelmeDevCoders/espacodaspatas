# Espaço das Patas

Site do salão pet Espaço das Patas (@espaco_das_patas), UR-02, Ibura, Recife. HTML, CSS e JavaScript puros, sem build.

- WhatsApp, serviços, horário, feriados e fotos: topo do `script.js`
- Pacotes, textos e endereço: `index.html`
- Se o endereço final não for `espacodaspatas.vercel.app`, trocar em `og:image` e no JSON-LD do `index.html`

Em parceria com a Krow Mobile. Site por @riquelme.dev.

## Contagem de cliques

Fica no Supabase da Krow (projeto `krow`), separada dos dados da Krow:

- `sites`: um registro por site parceiro, com o código do relatório
- `site_eventos`: uma linha por ação (`visita`, `agendar`, `servico`, `pacote`, `telefone`, `mapa`, `instagram`, `krow`), sem dados pessoais
- `registrar_site()`: única porta de entrada do site; `relatorio_site()`: só responde com o código certo

Para outro parceiro: inserir uma linha em `sites` e trocar `CONTA.site` no `script.js`.
Relatório: `relatorio.html#CODIGO` (o código está na coluna `token` de `sites`; não colocar no repositório).
