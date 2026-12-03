# Sara Ingrid — personal portfolio (v0.4)

Primeira versão funcional, estática e sem dependências de execução. Abra `index.html` em um navegador ou sirva a pasta usando `python -m http.server 8000`.

## Estrutura
- `index.html`: conteúdo e seções
- `style.css`: identidade visual, layout responsivo e animações leves
- `script.js`: menu mobile, filtros, certificado e animações de entrada
- `assets/`: fotos provisórias otimizadas em WebP

## Antes de publicar
- Validar autorização para divulgação de imagens de terceiros e certificados; substituir ou recortar se necessário.
- Confirmar currículo, LinkedIn e canal comercial (não inventados nesta versão).
- Validar descrições e status dos projetos; incluir capturas reais, demos e páginas detalhadas.
- Validar períodos e cargos; revisar textos e testar em dispositivos reais.
- Não publicar materiais corporativos internos ou TCC.

Esta versão usa HTML/CSS/JS para facilitar a revisão local sem instalação; uma migração para uma stack de componentes pode ocorrer na próxima fase, caso necessária. Não há backend ou envio de mensagens.

## Publicação — GitHub Pages
Em Settings > Pages, escolha Deploy from a branch, main, /(root) e Save. O site é estático e não precisa de build.

## Fotografias
Nove fotografias e o certificado reais, autorizados pela proprietária, foram incluídos em `assets/` em formato WebP. Manter a autorização de terceiros e a revisão de informações visíveis antes de trocar os arquivos.

## Capturas reais dos projetos
A prévia da barbearia foi copiada de `Barbershop-landing-page/evidence/preview-desktop.png`. Finance Tracker e Hola Idiomas podem usar as capturas oficiais geradas na publicação de seus próprios repositórios. O workflow `Capture real project previews` captura as demais páginas públicas com Playwright, salva as imagens em `assets/projects/` e registra um commit quando há mudanças. Se uma captura estiver indisponível, o card mantém um link direto para a demonstração, sem uma imagem fictícia. Para atualizar as capturas, execute o workflow manualmente em Actions. Em publicação a partir de uma branch, commits feitos pelo GITHUB_TOKEN podem não disparar nova implantação do Pages; um push posterior normal ou a publicação configurada via Actions pode ser necessário.

## Versão 0.3
Fotos reais, galeria e certificado; substituição das capas conceituais por capturas de interfaces e links de demonstração. A captura automática depende de execução bem-sucedida do workflow.

## Versão 0.4
Captura real do CareerMatch AI fornecida pela autora, otimizada em WebP e recortada para excluir a barra do navegador. Projeto em destaque, capturas estáticas leves, experiências profissionais individuais, registros de extensão e liderança com ampliação de fotos e seção independente de formação e conquistas. As datas e descrições profissionais permanecem sujeitas à conferência final da autora.
