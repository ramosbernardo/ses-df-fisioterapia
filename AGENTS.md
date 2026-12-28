# Regras do projeto

- App em React + Vite + TypeScript + Tailwind. Site estático no GitHub Pages: não crie backend nem use a API do Gemini em tempo de execução.
- Não altere `base` em `vite.config.ts`, `.github/workflows/deploy.yml`, a tabela usada em `src/lib/cloudSync.ts` nem as chaves de `localStorage`. O Supabase é exclusivo deste app, mas outros sites do autor usam o mesmo domínio github.io e, portanto, o mesmo `localStorage`.
- Os IDs dos itens (`11.2`) são a chave do progresso salvo. Pode corrigir textos, mas não renumere.
- Questões: só Certo/Errado, criadas com `ce()` de `src/data/questions/helper.ts`. Eixos 1 a 6 em `p1.ts`, 7 a 13 em `p2.ts`. O eixo 14 só tem discursiva.
- Todo item precisa de comentário que explique o gabarito e, quando for lei, cite o artigo.
- Não invente leis, artigos, números ou questões “de prova anterior”. Na dúvida, não inclua.
- Cadernos: siga a estrutura de `src/data/guides/axis11.ts` e registre o eixo em `src/data/studyGuides.ts`.
- Depois de mexer nos dados, rode `npm run check`.
- Textos em português do Brasil.
