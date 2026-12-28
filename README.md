# SES-DF Fisioterapia

App de estudo para o concurso da SES-DF, cargo Especialista em Saúde – Fisioterapeuta (Cebraspe). Usa a mesma base do [app do SARAH](https://github.com/ramosbernardo/Infra), adaptada para Certo/Errado.

**Site:** https://ramosbernardo.github.io/ses-df-fisioterapia/

## O concurso

| | |
|---|---|
| Edital | nº 1 – SES/DF, de 15/12/2026 |
| Inscrições | 17/02 a 09/03/2027, taxa de R$ 108,00 |
| Pedido de isenção | 18 a 25/01/2027 |
| Prova | 02/05/2027, à tarde, 4h30 |
| Vagas para Fisioterapeuta | 30 imediatas + 240 em cadastro de reserva |
| Objetivas | P1 com 50 itens e P2 com 70, Certo ou Errado (+1 / −1 / 0 em branco) |
| Mínimos | 10 na P1, 21 na P2 e 36 no total |
| Discursiva | até 30 linhas, 30 pontos, mínimo de 15 |

Dados reunidos em 28/12/2026 a partir de portais de concursos. Confirme na [página do Cebraspe](https://www.cebraspe.org.br/concursos/ses_df_26_especialista).

## O que já tem

- 14 eixos e 57 tópicos do edital, **em síntese** (não é o texto literal)
- 56 itens inéditos comentados, um por tópico das objetivas
- 2 temas de discursiva com espelho
- 1 caderno-modelo (item 11.2, suporte ventilatório)

Faltam os outros 55 cadernos e mais itens para montar uma prova completa de 120. Os itens foram escritos com IA: confira com a fonte antes de decorar.

## Google AI Studio

1. Em **Build**, abra o menu **+** da caixa de prompt e escolha **Import from GitHub**.
2. Selecione `ramosbernardo/ses-df-fisioterapia`.
3. Use os prompts de [docs/PROMPT_AI_STUDIO.md](docs/PROMPT_AI_STUDIO.md), na ordem.
4. Envie as mudanças para o GitHub. Cada envio à `main` publica o site.

Se houver conflito, mantenha a versão do GitHub em `vite.config.ts` e `.github/workflows/deploy.yml`.

## Supabase

O progresso fica na tabela `study_progress_ses_df`, no mesmo projeto do app do SARAH. O login é por link enviado por e-mail, e cada pessoa só acessa a própria linha.

Para o link abrir este app, inclua a URL do site em **Authentication → URL Configuration → Redirect URLs**.

A chave em `src/lib/cloudSync.ts` é a publicável. Nunca coloque a `service_role` no repositório, que é público.

## Rodar no computador

```bash
npm install
npm run dev
npm run check   # valida o banco de questões
```
