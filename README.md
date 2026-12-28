# SES-DF Fisioterapia

App de estudo para o concurso da SES-DF, cargo Especialista em Saúde – Fisioterapeuta (Cebraspe).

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

- 14 eixos e 57 tópicos, com nome curto e o **texto literal** do edital
- 569 itens inéditos comentados: pelo menos 10 por tópico em todos os eixos das provas objetivas (1 a 13)
- 2 temas de discursiva com espelho
- 56 cadernos: todos os tópicos dos eixos 1 a 13

O eixo 14 é só da discursiva e não tem caderno. Já há itens suficientes para uma prova completa de 120. Os itens foram escritos com IA: confira com a fonte antes de decorar.

## Google AI Studio

1. Em **Build**, abra o menu **+** da caixa de prompt e escolha **Import from GitHub**.
2. Selecione `ramosbernardo/ses-df-fisioterapia`.
3. Use os prompts de [docs/PROMPT_AI_STUDIO.md](docs/PROMPT_AI_STUDIO.md), na ordem.
4. Envie as mudanças para o GitHub. Cada envio à `main` publica o site.

Se houver conflito, mantenha a versão do GitHub em `vite.config.ts` e `.github/workflows/deploy.yml`.

## Supabase

Projeto exclusivo deste app: `estudos-ses-df-fisioterapia`. O progresso fica na tabela `study_progress`. O login é por link enviado por e-mail, e cada pessoa só acessa a própria linha.

Para o link abrir este app, em **Authentication → URL Configuration**, coloque a URL do site em **Site URL** e também em **Redirect URLs**.

A chave em `src/lib/cloudSync.ts` é a publicável. Nunca coloque a `service_role` no repositório, que é público.

## Rodar no computador

```bash
npm install
npm run dev
npm run check   # valida o banco de questões
```
