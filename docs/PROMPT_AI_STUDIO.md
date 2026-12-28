# Prompts para o Google AI Studio

Use um por vez e confira o resultado antes de passar ao próximo.

## 1. Edital literal (anexe o PDF oficial)

> Leia o AGENTS.md. No PDF anexo, localize os conhecimentos gerais (item 17.2.2) e os conhecimentos específicos do Cargo 17: Fisioterapeuta. Em `src/data/edital.ts`, troque a síntese de cada tópico pelo texto literal do edital, sem mudar os IDs nem a ordem. Liste à parte qualquer tópico do PDF que não exista no arquivo, sem incluí-lo ainda. Depois, atualize `version` e remova os avisos de que o texto é uma síntese.

## 2. Cadernos (um eixo por vez)

> Leia o AGENTS.md. Crie `src/data/guides/axis10.ts` com o caderno de todos os itens do eixo 10, na mesma estrutura de `src/data/guides/axis11.ts`: de 5 a 7 pontos de resumo, referência técnica, 3 pegadinhas e termos-chave. Registre o eixo em `src/data/studyGuides.ts`. Cite a norma ou a diretriz quando houver e marque com [CONFERIR] o que não tiver certeza.

Ordem sugerida: 10, 11, 9, 8, 7, 13, 12 (P2, com 70 itens) e depois 5, 6, 1, 2, 3, 4.

## 3. Itens Certo/Errado (um eixo por vez)

> Leia o AGENTS.md. Acrescente em `src/data/questions/p2.ts` 5 itens inéditos para cada tópico do eixo 10, no estilo Cebraspe, com `ce()`. Continue a numeração dos IDs e equilibre certos e errados. Varie os tipos (conceito, lei_seca, caso_clinico, restritivo). Cada item deve ter uma só afirmação a julgar e um comentário que explique o erro ou o acerto. Não repita itens existentes. Rode `npm run check`.

Para uma prova completa, são necessários pelo menos 50 itens na P1 e 70 na P2.

## 4. Temas de discursiva

> Leia o AGENTS.md. Acrescente 5 temas em `src/data/discursiveCases.ts`, na mesma estrutura dos existentes, sobre atualidades ligadas à saúde pública. Use três aspectos (A, B e C) de 10 pontos cada, com espelho e pontos-chave.

## 5. Revisão

> Revise os itens do eixo 10 em `src/data/questions/p2.ts` como examinador. Aponte gabarito duvidoso, ambiguidade, norma revogada ou desatualizada e comentário que não justifica a resposta. Liste os problemas antes de alterar o arquivo.
