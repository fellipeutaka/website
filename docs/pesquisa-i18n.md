# Internacionalização do site

Pesquisa de 1º de janeiro de 2027. Minha escolha é **next-intl**. Para experimentar uma biblioteca recém-lançada, testaria **next-fast-i18n** na página inicial e em um post. O cenário considerado é manter o inglês atual e acrescentar português brasileiro.

## Projetos recentes

Busquei [projetos com os tópicos Next.js e i18n](https://github.com/search?q=topic%3Ai18n+topic%3Anextjs+created%3A%3E%3D2026-10-01&type=repositories) e [repositórios criados em 2026](https://github.com/search?q=next-i18n+in%3Aname+created%3A%3E%3D2026-01-01+language%3Atypescript&type=repositories), sem mínimo de estrelas. As datas abaixo são da primeira publicação do pacote no npm, inclusive quando o adaptador veio depois da biblioteca. As estrelas são do repositório na data da pesquisa. Verifiquei compatibilidade declarada com Next.js 16.5 e React 19 e li os guias de integração. Na primeira etapa, comparei as bibliotecas pela documentação. Depois, medi as duas finalistas em um ambiente isolado e instalei next-intl no site.

| Biblioteca | Publicação em 2026 e versão | O que pesou para este site |
| --- | --- | --- |
| [Parla](https://github.com/parlajs/parla) · 3 ★ | [27 dez · @parlajs/nextjs 0.1.0](https://registry.npmjs.org/@parlajs%2fnextjs) | O [guia](https://parlajs.github.io/parla/adapters/react/nextjs/) mostra como combinar o compilador de catálogos com `withMDX`. O exemplo usa cabeçalhos e cookies. Para ter URLs compartilháveis por idioma, implementaríamos essa parte. |
| [@publira/intl](https://github.com/publira/intl) · 0 ★ | [13 dez · 0.1.3](https://registry.npmjs.org/@publira%2fintl) | [MessageFormat 2, validação de catálogos e Node 24+](https://github.com/publira/intl/tree/main/packages/intl). Gostei dos [testes de pré-renderização e dos dados enviados ao navegador](https://github.com/publira/intl/tree/main/apps/verification). O aplicativo define a relação entre segmentos de URL e idiomas. |
| [next-fast-i18n](https://github.com/Illyism/next-fast-i18n) · 27 ★ | [29 nov · 0.2.1](https://registry.npmjs.org/next-fast-i18n) | O [proxy](https://github.com/Illyism/next-fast-i18n/blob/main/src/proxy.ts) mantém o inglês sem prefixo. Dá para enviar só as mensagens usadas em cada componente interativo, sem acrescentar um plugin ao Next.js. |
| [next-safe-i18n](https://github.com/victorteokw/next-safe-i18n) · 1 ★ | [16 set · 0.1.1](https://registry.npmjs.org/next-safe-i18n) | API pequena para proxy e dicionários tipados. O exemplo cobre a página no servidor. Há menos orientação para navegação e metadados. |
| [i18n-fs](https://github.com/iamaliybi/i18n-fs) · 2 ★ | [22 ago · 0.9.0](https://registry.npmjs.org/i18n-fs) | Organiza mensagens por pastas e confere chaves e estrutura na compilação. O benefício seria maior com muitos catálogos de interface. Os textos longos aqui já estão em MDX. |
| [@comvi/next](https://github.com/comvi-io/comvi-js) · 3 ★ | [3 mai · 0.8.1](https://registry.npmjs.org/@comvi%2fnext) | Tem URLs localizadas e `getAlternates()`. O [guia do pacote](https://github.com/comvi-io/comvi-js/tree/main/packages/next) registra possíveis erros 404 de pré-carregamento ao voltar ao idioma padrão no Next.js 16.5. A navegação continua funcionando. |

O [benchmark do next-fast-i18n](https://github.com/Illyism/next-fast-i18n#benchmarks-vs-next-intl-default--aot-precompiled) usa next-intl 4.16.2. Os resultados motivaram [uma otimização no próprio next-intl](https://github.com/amannn/next-intl/pull/2553), publicada na [4.16.4](https://github.com/amannn/next-intl/blob/main/packages/next-intl/CHANGELOG.md#4164). A redução de 99% compara um recorte das mensagens com o catálogo inteiro. [next-intl também permite enviar apenas os textos necessários](https://next-intl.dev/docs/environments/server-client-components). Para comparar, mediria o JavaScript e os dados de Server Components da mesma página com os mesmos textos.

## Projetos conhecidos e publicações no X

- [next-intl](https://github.com/amannn/next-intl) · 4.409 ★ · [4.17.5](https://registry.npmjs.org/next-intl/4.17.5). Combina [navegação por idioma](https://next-intl.dev/docs/routing/navigation), [metadados traduzidos](https://next-intl.dev/docs/environments/actions-metadata-route-handlers) e [chaves tipadas](https://next-intl.dev/docs/workflows/typescript). Para testar algo novo, a [extração experimental de mensagens](https://next-intl.dev/docs/usage/extraction) permite escrever o texto no próprio componente, como hoje na [seção de abertura](../src/app/%5Blocale%5D/_components/hero-section.tsx).
- [next-i18next](https://github.com/i18next/next-i18next) · 6.168 ★ · [16.6.0](https://registry.npmjs.org/next-i18next/16.6.0). A [versão atual suporta o App Router](https://www.i18next.com/next/app-router/setup). Eu a priorizaria se houvesse catálogos ou plugins de i18next para reaproveitar. O [site](../package.json) não usa i18next.
- [gt-next](https://github.com/generaltranslation/gt) · 1.120 ★ · [12.2.1](https://registry.npmjs.org/gt-next/12.2.1). [Theo destacou a simplicidade do General Translation no X](https://x.com/theo/status/2008302190168019187). O [guia do App Router](https://generaltranslation.com/docs/react/v12/nextjs-quickstart) confirma a extração de JSX e strings e a opção de editar JSON local sem conta. Faz sentido se automatizar traduções for a prioridade.

A [busca direta do X](https://x.com/search?q=%22next-fast-i18n%22&f=live) exigiu login. Consultei posts públicos por links encontrados nos projetos, incluindo o de Theo na [página do General Translation](https://generaltranslation.com/) e [um exemplo de i18n tipado em React](https://x.com/trashh_dev/status/1558209179071877120) citado na [discussão do next-intl](https://github.com/amannn/next-intl/issues/410). Não consegui confirmar anúncios das bibliotecas de dezembro no X.

## O que mudou com o PR 2553

O [PR](https://github.com/amannn/next-intl/pull/2553) reduziu alocações na busca de chaves, antecipou o retorno de mensagens simples pré-compiladas e barateou o acesso ao cache de formatadores. Os tradutores no servidor compartilham o cache da requisição. No teste do autor, uma chamada simples caiu de 420 para 125 ns e uma com argumentos e cache aquecido caiu de 6,7 para 1,7 µs.

Em 1º de janeiro de 2027, comparei `createTranslator` do next-intl 4.17.5 e do next-fast-i18n 0.2.1 no Node 26.15.1 em modo de produção. Alternei a ordem das bibliotecas, descartei duas rodadas de aquecimento e usei a mediana de nove rodadas. Conferi se as saídas em português eram iguais.

| Operação | next-intl | next-fast-i18n |
| --- | --: | --: |
| Quatro chaves de navegação alternadas, 200 mil chamadas por rodada | 179 ns | 13 ns |
| Plural de artigos com contagens de 0 a 11, 20 mil chamadas por rodada | 1.216 ns | 39 ns |

Esses tempos são por chamada com o tradutor já criado e dados repetidos. A medição não inclui renderização, hidratação ou rede. A diferença para 100 chamadas simples seria de cerca de 0,017 ms. Para este portfólio, a extração automática e a navegação integrada pesaram mais.

## Como manter os idiomas do site

O [roteamento](../src/i18n/routing.ts) mantém as URLs existentes em inglês e usa `/pt-BR` para português. O [proxy](../src/proxy.ts) deixa a URL determinar o idioma, independentemente da configuração do navegador. A [configuração de requisição](../src/i18n/request.ts) lê o idioma com [`next/root-params`](https://next-intl.dev/docs/routing/setup#static-rendering).

1. Escreva o texto em inglês com [`useExtracted()`](https://next-intl.dev/docs/usage/extraction) ou `await getExtracted()` em funções assíncronas do servidor. Nos componentes interativos e nos hooks usados por eles, use `useExtracted("client")`. O [layout](../src/app/%5Blocale%5D/layout.tsx) envia apenas esse grupo de mensagens ao navegador.
2. Rode `pnpm dev` e abra a página alterada, ou use `pnpm build` para processar todas as rotas. O [plugin](../next.config.ts) mantém o [catálogo de origem](../messages/en.json) e cria entradas vazias no [catálogo em português](../messages/pt-BR.json). Preencha essas entradas, preservando os parâmetros ICU. Revise o diff dos dois arquivos quando mudar o texto original, pois os identificadores são gerados a partir das mensagens.
3. Para páginas, projetos e artigos, mantenha o MDX original e adicione um arquivo vizinho com o sufixo `.pt-BR.mdx`. Por exemplo, [original](../src/content/blog/macos-apps/index.mdx) e [tradução](../src/content/blog/macos-apps/index.pt-BR.mdx). Preserve o slug, a data e a capa. Confira os links internos e as âncoras dos títulos traduzidos.
4. Confira as duas versões com `pnpm lint`, `pnpm type-check` e `pnpm build`. Teste a troca de idioma em uma página filtrada e verifique os links de idioma nos metadados.

Os [loaders do Fumadocs](../src/lib/source.ts) usam [`fallbackLanguage: null`](https://www.fumadocs.dev/docs/headless/internationalization/config#fallback-language) para evitar páginas em português com conteúdo em inglês. Os posts agendados entram na geração de parâmetros, mas permanecem indisponíveis até a data de publicação em São Paulo. O mesmo vale para a [imagem do artigo](../src/app/%5Blocale%5D/og/%5B...slug%5D/route.ts).
