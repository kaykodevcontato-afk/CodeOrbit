    const lessons = [
      {category:"HTML",name:"head",group:"Documento",syntax:"<head> ... </head>",desc:"Guarda informações sobre a página que não aparecem diretamente no conteúdo visual, como título, metadados e links para arquivos externos.",tip:"O elemento head fica dentro de html e antes de body. Pense nele como a área de configuração da página.",tags:["meta","title","link"],code:`<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <title>Minha primeira página</title>\n</head>\n<body>\n  <h1>Olá, CodeOrbit!</h1>\n  <p>O título da aba está configurado no head.</p>\n</body>\n</html>`},
      {category:"HTML",name:"meta",group:"Documento",syntax:'<meta charset="UTF-8">',desc:"Fornece metadados: informações sobre o documento, como codificação de caracteres, descrição e configuração para telas móveis. É um elemento vazio, sem tag de fechamento.",tip:"Experimente trocar o conteúdo de description no exemplo. A descrição não aparece como texto dentro da página.",tags:["head","charset","viewport"],code:`<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <meta name="description" content="Página de estudos HTML">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Meta tags</title>\n</head>\n<body><h1>Metadados configurados!</h1></body>\n</html>`},
      {category:"HTML",name:"title",group:"Documento",syntax:"<title>Meu site</title>",desc:"Define o nome da página exibido na aba do navegador, nos favoritos e em outros contextos. Deve ficar dentro de head.",tip:"Mude o texto entre as tags title e execute. Observe o título da aba do navegador.",tags:["head","aba do navegador"],code:`<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <title>Meu site CodeOrbit</title>\n</head>\n<body><h1>Veja o título na aba do navegador.</h1></body>\n</html>`},
      {category:"HTML",name:"link",group:"Documento",syntax:'<link rel="stylesheet" href="estilo.css">',desc:"Relaciona o documento a um recurso externo. É muito usado para conectar uma folha de estilos CSS ou um ícone. Fica em head e não tem fechamento.",tip:"href indica o endereço do arquivo. rel informa a relação, por exemplo stylesheet para CSS.",tags:["rel","href","CSS"],code:`<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <title>Conectando CSS</title>\n  <style>body{font-family:Arial;background:#eaf7ff;color:#123;padding:20px}</style>\n  <!-- Exemplo de link externo: -->\n  <!-- <link rel="stylesheet" href="estilo.css"> -->\n</head>\n<body><h1>CSS conectado!</h1><p>O estilo muda a aparência da página.</p></body>\n</html>`},
      {category:"HTML",name:"body",group:"Conteúdo",syntax:"<body> ... </body>",desc:"Contém tudo o que é exibido na área principal do navegador: textos, imagens, links, formulários, menus e demais conteúdos.",tip:"O conteúdo visível da página deve ficar dentro de body. Normalmente existe apenas um body por documento.",tags:["conteúdo visível","html"],code:`<!DOCTYPE html>\n<html lang="pt-BR">\n<head><title>Elemento body</title></head>\n<body>\n  <h1>Conteúdo da página</h1>\n  <p>Este texto está dentro do body.</p>\n  <button>Um botão</button>\n</body>\n</html>`},
      {category:"HTML",name:"a",group:"Conteúdo",syntax:'<a href="https://exemplo.com">Visitar</a>',desc:"Cria um link para outra página, arquivo, endereço de e-mail ou uma seção da mesma página. O destino é informado pelo atributo href.",tip:"href é o destino do link. Use target=\"_blank\" quando quiser abrir em outra aba, com cuidado e rel=\"noopener noreferrer\".",tags:["href","links","navegação"],code:`<!DOCTYPE html>\n<html lang="pt-BR"><head><title>Links</title></head>\n<body>\n  <h1>Links HTML</h1>\n  <p><a href="https://developer.mozilla.org/pt-BR/docs/Web/HTML">Aprenda HTML na MDN</a></p>\n  <p><a href="#contato">Ir para contato</a></p>\n  <h2 id="contato">Contato</h2>\n</body></html>`},
      {category:"HTML",name:"header",group:"Estrutura",syntax:"<header> ... </header>",desc:"Representa o cabeçalho de uma página ou de uma seção. Pode conter logotipo, título, introdução ou navegação.",tip:"header é semântico: informa o papel daquele bloco. Não confunda com head, que guarda metadados do documento.",tags:["cabeçalho","semântica"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Header</title></head><body>\n<header><h1>CodeOrbit</h1><p>Explorando a programação.</p></header>\n<main><p>O conteúdo principal começa aqui.</p></main>\n</body></html>`},
      {category:"HTML",name:"div",group:"Estrutura",syntax:'<div class="caixa"> ... </div>',desc:"É um contêiner genérico em bloco, usado para agrupar elementos quando não existe um elemento semântico mais adequado.",tip:"Use div para organização e estilização. Quando possível, prefira elementos como header, main, section e footer para dar significado ao conteúdo.",tags:["contêiner","class","bloco"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Div</title><style>.caixa{padding:18px;background:#dff7ff;border:2px solid #1595aa;border-radius:12px}</style></head><body>\n<div class="caixa"><h2>Minha caixa</h2><p>O div agrupa estes elementos.</p></div>\n</body></html>`},
      {category:"HTML",name:"span",group:"Texto",syntax:'<span class="destaque">texto</span>',desc:"É um contêiner genérico em linha, usado para selecionar ou estilizar uma parte pequena do texto sem criar uma nova linha.",tip:"Compare span com div: span fica no fluxo do texto; div normalmente começa em uma nova linha.",tags:["inline","texto","class"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Span</title><style>.destaque{color:#087f9b;font-weight:bold;background:#dff7ff;padding:3px 7px;border-radius:5px}</style></head><body>\n<p>Aprender HTML pode ser <span class="destaque">muito interessante</span>!</p>\n</body></html>`},
      {category:"HTML",name:"small",group:"Texto",syntax:"<small>observação</small>",desc:"Representa comentários laterais, letras miúdas ou informações secundárias, como avisos e notas legais.",tip:"small altera o significado do conteúdo para informação secundária; não use apenas para diminuir qualquer texto por aparência.",tags:["nota","texto secundário"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Small</title></head><body>\n<h1>Cadastro CodeOrbit</h1><p>Crie sua conta para continuar.</p>\n<small>Ao continuar, você concorda com os termos de uso.</small>\n</body></html>`},
      {category:"HTML",name:"h1",group:"Texto",syntax:"<h1>Título principal</h1>",desc:"Define o título de maior nível da página ou seção. Os títulos HTML organizam a hierarquia do conteúdo.",tip:"Use os níveis de título em ordem lógica. Em geral, a página tem um h1 principal e subtítulos h2, h3 etc.",tags:["título","hierarquia"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>H1</title></head><body>\n<h1>Meu grande projeto</h1><p>Uma introdução ao assunto.</p>\n</body></html>`},
      {category:"HTML",name:"h2",group:"Texto",syntax:"<h2>Subtítulo</h2>",desc:"Define um título de segundo nível, normalmente usado para dividir o conteúdo que está abaixo do título principal ou de outra seção.",tip:"Não escolha h2 só pelo tamanho visual. Escolha pelo nível hierárquico do assunto.",tags:["subtítulo","hierarquia"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>H2</title></head><body>\n<h1>Curso de HTML</h1><h2>Aula 1: estrutura</h2><p>Vamos conhecer as tags.</p>\n</body></html>`},
      {category:"HTML",name:"p",group:"Texto",syntax:"<p>Um parágrafo.</p>",desc:"Agrupa um bloco de texto em parágrafo. O navegador adiciona espaçamento antes e depois por padrão.",tip:"Use p para parágrafos de texto, não para criar espaços vazios entre elementos.",tags:["parágrafo","texto"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Parágrafo</title></head><body>\n<h1>Sobre mim</h1><p>Estou começando a aprender programação com HTML.</p><p>Este é um segundo parágrafo.</p>\n</body></html>`},
      {category:"HTML",name:"nav",group:"Estrutura",syntax:"<nav> ... links ... </nav>",desc:"Representa uma área com links de navegação importantes, como o menu principal ou um índice de seções.",tip:"Nem todo grupo de links precisa ser nav. Reserve-o para blocos de navegação relevantes.",tags:["menu","navegação"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Nav</title></head><body>\n<nav><a href="#inicio">Início</a> | <a href="#aulas">Aulas</a> | <a href="#sobre">Sobre</a></nav>\n<h1 id="inicio">Bem-vindo</h1><h2 id="aulas">Aulas</h2><h2 id="sobre">Sobre</h2>\n</body></html>`},
      {category:"HTML",name:"form",group:"Formulários",syntax:"<form> ... </form>",desc:"Agrupa controles para coletar dados e enviá-los ou processá-los. Pode conter input, button, label e outros campos.",tip:"Para um formulário real, configure action e method e associe cada campo a um label. Este exemplo demonstra a estrutura visual.",tags:["formulário","dados","method"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Formulário</title></head><body>\n<form onsubmit="event.preventDefault();document.getElementById('retorno').textContent='Olá, '+document.getElementById('nome').value+'!';">\n<label for="nome">Seu nome:</label><input id="nome" name="nome" required>\n<button type="submit">Enviar</button>\n</form><p id="retorno"></p>\n</body></html>`},
      {category:"HTML",name:"input",group:"Formulários",syntax:'<input type="text" name="nome">',desc:"Cria um campo de entrada de dados. O atributo type define o tipo: texto, e-mail, senha, número, data, checkbox e vários outros.",tip:"input é um elemento vazio. Use label para informar claramente o que deve ser digitado.",tags:["type","name","value","required"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Input</title></head><body>\n<label for="email">E-mail:</label>\n<input id="email" type="email" placeholder="voce@email.com">\n<p>Experimente digitar um endereço de e-mail.</p>\n</body></html>`},
      {category:"HTML",name:"button",group:"Formulários",syntax:'<button type="button">Clique</button>',desc:"Cria um botão interativo. Dentro de um formulário, type=\"submit\" envia os dados; type=\"button\" é usado para ações personalizadas.",tip:"Defina type explicitamente. Um button dentro de form pode enviar o formulário por padrão se o type for omitido.",tags:["type","click","ação"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Button</title></head><body>\n<button type="button" onclick="document.getElementById('msg').textContent='Você clicou no botão!';">Clique aqui</button>\n<p id="msg">Aguardando ação...</p>\n</body></html>`},
      {category:"HTML",name:"main",group:"Estrutura",syntax:"<main> ... </main>",desc:"Identifica o conteúdo dominante e exclusivo daquela página. Normalmente existe apenas um main visível por documento.",tip:"main não deve envolver menus repetidos em várias páginas, como navegação global e rodapé.",tags:["conteúdo principal","semântica"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Main</title></head><body>\n<header><h1>CodeOrbit</h1></header>\n<main><h2>Conteúdo principal</h2><p>O assunto central desta página fica aqui.</p></main>\n<footer>Rodapé</footer>\n</body></html>`},
      {category:"HTML",name:"section",group:"Estrutura",syntax:"<section> ... </section>",desc:"Agrupa conteúdo relacionado em uma seção temática, geralmente identificada por um título.",tip:"Se o bloco não tiver um tema próprio ou título, talvez uma div seja mais adequada.",tags:["seção","tema"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Section</title></head><body>\n<section><h2>Sobre o curso</h2><p>Aprenda a criar páginas para a Web.</p></section>\n<section><h2>O que você vai aprender</h2><p>Tags, atributos e estrutura.</p></section>\n</body></html>`},
      {category:"HTML",name:"strong",group:"Texto",syntax:"<strong>Importante</strong>",desc:"Indica que o conteúdo tem forte importância, seriedade ou urgência. Geralmente aparece em negrito, mas seu significado é semântico.",tip:"Use strong quando o texto for importante, não apenas para deixar uma palavra em negrito por estética.",tags:["importância","ênfase semântica"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Strong</title></head><body>\n<p><strong>Atenção:</strong> salve seu projeto antes de fechar o navegador.</p>\n</body></html>`},
      {category:"HTML",name:"aside",group:"Estrutura",syntax:"<aside> ... </aside>",desc:"Representa conteúdo complementar ao conteúdo principal, como uma dica, uma nota lateral, uma biografia ou links relacionados.",tip:"O conteúdo de aside deve ser relacionado ao assunto ao redor, mas não fazer parte do fluxo principal.",tags:["complemento","barra lateral"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Aside</title></head><body>\n<main><h1>Aprendendo HTML</h1><p>HTML estrutura o conteúdo da Web.</p>\n<aside><h2>Dica</h2><p>Pratique um pouco todos os dias.</p></aside></main>\n</body></html>`},
      {category:"HTML",name:"footer",group:"Estrutura",syntax:"<footer> ... </footer>",desc:"Representa o rodapé de uma página ou seção. Pode conter autoria, direitos autorais, contatos e links relacionados.",tip:"Você pode ter um footer no final da página e outros dentro de seções ou artigos.",tags:["rodapé","autoria"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Footer</title></head><body>\n<main><h1>CodeOrbit</h1><p>Conteúdo da página.</p></main>\n<footer><p>© 2026 CodeOrbit · Todos os direitos reservados.</p></footer>\n</body></html>`},
      {category:"HTML",name:"br",group:"Texto",syntax:"Linha 1<br>Linha 2",desc:"Insere uma quebra de linha dentro de um texto, sem iniciar um novo parágrafo.",tip:"Use br quando a quebra fizer parte do conteúdo, como endereço ou poema. Para espaçamento visual, use CSS.",tags:["quebra de linha","elemento vazio"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>BR</title></head><body>\n<p>Rua das Flores, 123<br>Centro<br>Arcoverde - PE</p>\n</body></html>`},
      {category:"HTML",name:"script",group:"JavaScript",syntax:"<script> código JavaScript </script>",desc:"Insere ou carrega JavaScript, permitindo adicionar comportamento e interatividade à página. Pode ficar no head ou no body.",tip:"Para arquivos externos, use src. O atributo defer permite baixar o script sem bloquear a análise do HTML.",tags:["JavaScript","src","defer"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Script</title></head><body>\n<h1 id="titulo">Texto original</h1>\n<button onclick="mudarTexto()">Mudar texto</button>\n<script>function mudarTexto(){document.getElementById('titulo').textContent='JavaScript em ação!';}</script>\n</body></html>`},
      {category:"HTML",name:"class",group:"Atributos",syntax:'<p class="destaque">Texto</p>',desc:"Atributo global usado para classificar um ou mais elementos. É muito utilizado para aplicar estilos CSS e selecionar elementos com JavaScript.",tip:"Vários elementos podem compartilhar a mesma class. Um elemento também pode ter mais de uma classe, separadas por espaços.",tags:["atributo global","CSS","reutilização"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Class</title><style>.destaque{color:#087f9b;background:#dff7ff;padding:8px;border-radius:8px}.grande{font-size:24px}</style></head><body>\n<p class="destaque">Tenho a classe destaque.</p><p class="destaque grande">Tenho duas classes.</p>\n</body></html>`},
      {category:"HTML",name:"id",group:"Atributos",syntax:'<h2 id="contato">Contato</h2>',desc:"Identifica unicamente um elemento dentro da página. Pode ser usado em links internos, CSS e JavaScript.",tip:"Evite repetir o mesmo id em elementos diferentes. Para aplicar o mesmo estilo em vários itens, prefira class.",tags:["identificador único","âncora","JavaScript"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>ID</title><style>#especial{color:#087f9b}</style></head><body>\n<h1 id="topo">Início</h1><p>Conteúdo da página.</p>\n<a href="#contato">Pular para contato</a><h2 id="contato">Contato</h2><a href="#topo">Voltar ao topo</a>\n</body></html>`},
      {category:"HTML",name:"href",group:"Atributos",syntax:'<a href="https://exemplo.com">Link</a>',desc:"Atributo que informa o endereço de destino de um link a ou de recursos relacionados, como uma folha CSS em link.",tip:"href é um atributo, não uma tag HTML. Pode receber uma URL, um caminho de arquivo ou uma âncora como #contato.",tags:["atributo","URL","destino"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Href</title></head><body>\n<a href="https://www.google.com">Abrir Google</a><hr>\n<a href="#fim">Ir ao final</a><div style="height:130px"></div><p id="fim">Você chegou ao final.</p>\n</body></html>`},
      {category:"HTML",name:"src",group:"Atributos",syntax:'<img src="foto.jpg" alt="Descrição">',desc:"Atributo que indica a origem de um recurso incorporado, como uma imagem, um áudio, um vídeo ou um script externo.",tip:"src também é atributo, não tag. Em imagens, inclua alt para descrever a imagem a quem usa leitores de tela.",tags:["atributo","imagem","arquivo"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Src</title></head><body>\n<h1>Imagem usando src</h1>\n<img src="https://placehold.co/420x180/10243b/43d9e8?text=CodeOrbit" alt="Imagem de demonstração CodeOrbit" style="max-width:100%;border-radius:12px">\n<p>O endereço da imagem está no atributo src.</p>\n</body></html>`}

      ,{category:"CSS",name:"CSS",group:"Fundamentos",syntax:"seletor { propriedade: valor; }",desc:"CSS é a linguagem que define a aparência dos elementos HTML: cores, fontes, espaçamentos, tamanhos e posicionamento.",tip:"CSS pode ser escrito em um arquivo .css conectado pelo elemento link, dentro de style ou diretamente no atributo style. Neste projeto, praticaremos no editor.",tags:["estilo","seletor","propriedade"],code:`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="UTF-8"><title>Primeiro CSS</title>
<style>
  body { font-family: Arial; background: #eef7ff; padding: 24px; }
  h1 { color: #087f9b; }
  p { color: #334155; }
</style></head>
<body><h1>Olá, CSS!</h1><p>O CSS mudou as cores e a fonte desta página.</p></body></html>`}
      ,{category:"CSS",name:"seletor",group:"Seletores",syntax:"p { color: blue; }",desc:"O seletor indica quais elementos HTML receberão uma regra CSS. Pode selecionar tags, classes, IDs e combinações.",tip:"Troque p por h1 no exemplo e observe que apenas o título recebe a regra.",tags:["tag","classe","ID"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Seletores CSS</title><style>
p { color: #087f9b; font-weight: bold; }
</style></head><body><h1>Um título</h1><p>Este parágrafo foi selecionado por p.</p><p>Este também.</p></body></html>`}
      ,{category:"CSS",name:"color",group:"Propriedades",syntax:"color: red;",desc:"Define a cor do texto de um elemento. Aceita nomes de cores, códigos hexadecimais, RGB, HSL e outras notações.",tip:"Experimente trocar #087f9b por red, blue ou #e05b35.",tags:["texto","cor","propriedade"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Color</title><style>h1 { color: #087f9b; }</style></head><body><h1>Minha cor pode mudar!</h1><p>Edite o valor de color no CSS.</p></body></html>`}
      ,{category:"CSS",name:"background",group:"Propriedades",syntax:"background-color: #eaf7ff;",desc:"Define o fundo de um elemento. background-color altera a cor; background também pode configurar imagens, gradientes e outros fundos.",tip:"Altere a cor de fundo do body para visualizar a mudança em toda a página.",tags:["fundo","cor","gradiente"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Background</title><style>
body { background-color: #eaf7ff; padding: 20px; }
.caixa { background: #12304a; color: white; padding: 20px; }
</style></head><body><div class="caixa">Este bloco tem um fundo diferente.</div></body></html>`}
      ,{category:"CSS",name:"font-size",group:"Propriedades",syntax:"font-size: 24px;",desc:"Controla o tamanho do texto. Pode usar unidades como px, rem, em e porcentagem.",tip:"Teste 16px, 24px e 2rem. Em projetos responsivos, rem costuma facilitar a consistência dos tamanhos.",tags:["texto","tamanho","unidades"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Font size</title><style>
.pequeno { font-size: 14px; }
.grande { font-size: 28px; }
</style></head><body><p class="pequeno">Texto menor</p><p class="grande">Texto maior</p></body></html>`}
      ,{category:"CSS",name:"margin e padding",group:"Espaçamento",syntax:"margin: 20px; padding: 20px;",desc:"margin cria espaço externo ao redor do elemento. padding cria espaço interno entre o conteúdo e a borda.",tip:"Altere margin e padding separadamente para perceber a diferença entre espaço externo e interno.",tags:["espaçamento","caixa","layout"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Margin e padding</title><style>
body { background: #eaf1f8; }
.caixa { margin: 25px; padding: 25px; background: #b9ecf2; border: 2px solid #087f9b; }
</style></head><body><div class="caixa">Conteúdo dentro da caixa</div></body></html>`}
      ,{category:"CSS",name:"border",group:"Propriedades",syntax:"border: 2px solid #087f9b;",desc:"Adiciona uma borda ao redor de um elemento. É possível definir espessura, estilo e cor.",tip:"Experimente solid, dashed e dotted. Também altere border-radius para arredondar os cantos.",tags:["borda","estilo","raio"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Border</title><style>
.caixa { border: 3px dashed #087f9b; border-radius: 14px; padding: 20px; }
</style></head><body><div class="caixa">Minha caixa com borda tracejada.</div></body></html>`}
      ,{category:"CSS",name:"display",group:"Layout",syntax:"display: flex;",desc:"Controla como um elemento participa do layout. Valores comuns incluem block, inline, none, flex e grid.",tip:"Troque flex por block e compare como os cartões deixam de ficar lado a lado.",tags:["layout","flex","block"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Display</title><style>
.lista { display: flex; gap: 10px; }
.item { background: #dff7ff; padding: 20px; border-radius: 8px; }
</style></head><body><div class="lista"><div class="item">Item 1</div><div class="item">Item 2</div><div class="item">Item 3</div></div></body></html>`}
      ,{category:"JS",name:"JavaScript",group:"Fundamentos",syntax:"let mensagem = 'Olá!';",desc:"JavaScript é uma linguagem de programação que adiciona lógica e comportamento às páginas, como cliques, cálculos, validações e atualização de conteúdo.",tip:"Neste laboratório, o JavaScript do exemplo roda dentro da prévia isolada. O JavaScript que controla o CodeOrbit fica separado no arquivo script.js.",tags:["lógica","interatividade","programação"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Primeiro JavaScript</title></head><body>
<h1 id="titulo">Olá!</h1><button onclick="document.getElementById('titulo').textContent='JavaScript funcionando!'">Clique aqui</button>
</body></html>`}
      ,{category:"JS",name:"let e const",group:"Variáveis",syntax:"let nome = 'Ana'; const idade = 20;",desc:"Variáveis guardam valores para serem usados pelo programa. let permite reatribuir o valor; const cria uma referência que não pode ser reatribuída.",tip:"Use const por padrão quando não precisar reatribuir a variável. Use let quando o valor precisar mudar.",tags:["variáveis","let","const"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Variáveis</title></head><body><p id="saida"></p><script>
const nome = "CodeOrbit";
let aulas = 3;
aulas = aulas + 1;
document.getElementById("saida").textContent = nome + " tem " + aulas + " módulos em estudo.";
</script></body></html>`}
      ,{category:"JS",name:"function",group:"Funções",syntax:"function saudacao() { ... }",desc:"Uma função reúne instruções que podem ser executadas quando chamadas. Ajuda a organizar e reutilizar código.",tip:"Clique no botão para chamar a função. Edite a mensagem dentro de saudacao().",tags:["função","reutilização","chamada"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Funções</title></head><body>
<p id="mensagem">Aguardando...</p><button onclick="saudacao()">Executar função</button>
<script>
function saudacao() {
  document.getElementById("mensagem").textContent = "Olá! Você executou uma função.";
}
</script></body></html>`}
      ,{category:"JS",name:"eventos",group:"Interatividade",syntax:'elemento.addEventListener("click", função)',desc:"Eventos permitem reagir a ações do usuário, como cliques, digitação, envio de formulário e movimentos do mouse.",tip:"addEventListener registra uma função para ser executada quando o evento acontecer.",tags:["click","evento","addEventListener"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>Eventos</title></head><body>
<button id="botao">Clique para contar</button><p id="contador">Cliques: 0</p>
<script>
let total = 0;
document.getElementById("botao").addEventListener("click", function() {
  total++;
  document.getElementById("contador").textContent = "Cliques: " + total;
});
</script></body></html>`}
      ,{category:"JS",name:"if e else",group:"Lógica",syntax:"if (condição) { ... } else { ... }",desc:"if executa um bloco quando uma condição é verdadeira. else permite definir o que acontece quando ela é falsa.",tip:"Altere o valor de nota e execute novamente para testar os dois caminhos.",tags:["condição","decisão","lógica"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>If e else</title></head><body><p id="resultado"></p><script>
const nota = 8;
if (nota >= 7) {
  document.getElementById("resultado").textContent = "Aprovado!";
} else {
  document.getElementById("resultado").textContent = "Estude mais um pouco.";
}
</script></body></html>`}
      ,{category:"JS",name:"querySelector",group:"DOM",syntax:'document.querySelector(".classe")',desc:"querySelector encontra o primeiro elemento que corresponde a um seletor CSS. Com JavaScript, você pode ler ou alterar esse elemento.",tip:"O seletor pode ser uma tag (h1), uma classe (.aviso) ou um ID (#titulo).",tags:["DOM","seletor","elemento"],code:`<!DOCTYPE html><html lang="pt-BR"><head><title>DOM</title></head><body>
<h1 class="titulo">Texto inicial</h1><button onclick="document.querySelector('.titulo').textContent='Texto alterado pelo JS!'">Alterar título</button>
</body></html>`}

    ];
    const nav=document.getElementById('lessonNav'), editor=document.getElementById('codeEditor'), frame=document.getElementById('resultFrame');
    let current=0;
    let activeCategory="HTML";
    function renderNav(){
      const groups={};
      lessons.forEach((lesson,index)=>{
        if(lesson.category===activeCategory){
          if(!groups[lesson.group]) groups[lesson.group]=[];
          groups[lesson.group].push(index);
        }
      });
      nav.innerHTML="";
      document.querySelectorAll(".category-btn").forEach(btn=>{
        const selected=btn.dataset.category===activeCategory;
        btn.classList.toggle("active",selected);
        btn.setAttribute("aria-pressed",String(selected));
      });
      Object.entries(groups).forEach(([group,items])=>{
        const label=document.createElement("div");
        label.className="side-title";
        label.style.marginTop="18px";
        label.textContent=group.toUpperCase();
        nav.appendChild(label);
        items.forEach(index=>{
          const button=document.createElement("button");
          button.type="button";
          button.className="navitem"+(index===current?" active":"");
          button.innerHTML=`<span class="num">${String(index+1).padStart(2,"0")}</span><span>${lessons[index].name}</span>`;
          button.addEventListener("click",()=>selectLesson(index));
          nav.appendChild(button);
        });
      });
    }
    function selectLesson(i){
      current=i;const l=lessons[i];activeCategory=l.category;
      document.getElementById('lessonKicker').textContent=`AULA ${String(i+1).padStart(2,'0')} / ${l.group.toUpperCase()}`;
      document.getElementById('lessonTitle').textContent=`<${l.name}>`;
      document.getElementById('lessonDescription').textContent=l.desc;
      document.getElementById('lessonSyntax').textContent=l.syntax;
      document.getElementById('lessonTip').textContent=l.tip;
      document.getElementById('lessonTags').innerHTML=l.tags.map(t=>`<span class="chip">${t}</span>`).join('');
      editor.value=l.code;run();renderNav();
    }
    function run(){frame.srcdoc=editor.value}
    document.querySelectorAll(".category-btn").forEach(btn=>{
      btn.addEventListener("click",()=>{
        const category=btn.dataset.category;
        const firstIndex=lessons.findIndex(lesson=>lesson.category===category);
        if(firstIndex!==-1) selectLesson(firstIndex);
      });
    });
    document.getElementById('runBtn').addEventListener('click',run);
    document.getElementById('resetBtn').addEventListener('click',()=>{editor.value=lessons[current].code;run()});
    editor.addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const s=editor.selectionStart;editor.setRangeText('  ',s,editor.selectionEnd,'end')}});
    renderNav();selectLesson(0);
