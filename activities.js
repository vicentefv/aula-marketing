/* Atividades da aula «Comunicação Digital e Marketing».
   Cada atividade vem logo a seguir à matéria que pratica. Os dados são partilhados
   entre a apresentação (que faz de ecrã) e os telemóveis.
   Tipos: lobby · cloud (nuvem) · sort (arrastar para grupos) · form (escrever, com votação opcional)
          order (ordenar a história) · quiz (perguntas com tempo) · rate (votação por grupo, de 1 a 5) */
(()=>{
const G='#2EE08A',L='#C8F560',M='#7FD6FF',P='#FFB86B';
const SPINE_LAB=['Era uma vez…','Todos os dias…','Até que um dia…','Por causa disso…','Por causa disso…','Por causa disso…','Até que finalmente…','E desde então…'];

window.ACT={
 lobby:{type:'lobby',t:'Entrada'},

 marcas:{type:'cloud',t:'Marcas da turma',q:'Escreve marcas de que gostas (até 3). Vão ser usadas nas atividades.',pool:true},

 primsec:{type:'sort',t:'Primário ou secundário?',q:'Arrasta cada fonte de dados para o tipo certo.',lim:60,
  buckets:[{k:'p',t:'Primário',c:G},{k:'s',t:'Secundário',c:M}],
  items:[{t:'Censos do INE sobre a população de Lisboa',b:'s'},{t:'Inquérito feito por ti a 30 estudantes do campus',b:'p'},
   {t:'Pesquisas por «jogos retro» no Google Trends',b:'s'},{t:'Entrevista a 5 clientes da loja',b:'p'},
   {t:'Relatório DataReportal sobre redes sociais em Portugal',b:'s'},{t:'Observar durante 1 hora quem entra na loja',b:'p'},
   {t:'Estatísticas da Pordata sobre rendimentos',b:'s'},{t:'Sondagem nos stories da marca',b:'p'}]},

 posicionar:{type:'form',t:'Posiciona a marca',q:'Completa a fórmula para a marca que te calhou.',lim:150,assign:'marcas',vote:true,
  fields:[{k:'pub',l:'Para (o público)',ph:'estudantes que acabaram de chegar à cidade'},{k:'nec',l:'que (a necessidade)',ph:'querem treinar sem gastar muito'},
   {k:'cat',l:'a marca é (a categoria)',ph:'o ginásio'},{k:'dif',l:'que (a diferença)',ph:'abre às 6h e não pede fidelização'}],
  show:'Para {pub} que {nec}, {A} é {cat} que {dif}.'},

 persona:{type:'form',t:'Cria a persona',q:'A persona da marca que te calhou.',lim:300,assign:'marcas',
  fields:[{k:'nome',l:'Nome e idade',ph:'Tiago, 22 anos'},{k:'dia',l:'Como é o dia desta pessoa?',ph:'estuda de manhã, trabalha num café à tarde'},
   {k:'obj',l:'O que quer conseguir?',ph:'poupar para ir de Erasmus'},{k:'fru',l:'O que lhe causa frustração?',ph:'perder tempo à procura de coisas baratas'},
   {k:'onl',l:'Onde passa tempo online e em quem confia?',ph:'TikTok; confia em amigos e em creators pequenos'}],
  show:'<b>{nome}</b> · {A}<br>Dia: {dia}<br>Quer: {obj}<br>Frustração: {fru}<br>Online: {onl}'},

 quatrop:{type:'sort',t:'Que P é este?',q:'Loja Save Point: arrasta cada decisão para o P certo.',lim:75,
  buckets:[{k:'pr',t:'Produto',c:G},{k:'pc',t:'Preço',c:L},{k:'pa',t:'Praça',c:M},{k:'pm',t:'Promoção',c:P}],
  items:[{t:'Vender jogos usados testados um a um',b:'pr'},{t:'Desconto de 20% para estudantes',b:'pc'},
   {t:'Abrir um balcão no campus ao sábado',b:'pa'},{t:'Publicar 3 TikToks por semana',b:'pm'},
   {t:'Garantia de troca durante 30 dias',b:'pr'},{t:'Vender também pelo OLX',b:'pa'},
   {t:'Pagar a um streamer para jogar na Twitch',b:'pm'},{t:'Jogos entre 5 € e 60 €',b:'pc'}]},

 smart:{type:'form',t:'Torna-o SMART',q:'Transforma «Quero que a Save Point fique conhecida no campus» num objetivo SMART.',lim:150,vote:true,check:'smart',
  fields:[{k:'t',l:'O objetivo SMART',ph:'300 estudantes … até …',ta:true}],show:'{t}'},

 canais:{type:'sort',t:'Próprio, pago ou ganho?',q:'Arrasta cada meio para o grupo certo.',lim:75,
  buckets:[{k:'own',t:'Próprio',c:G},{k:'paid',t:'Pago',c:L},{k:'earned',t:'Ganho',c:M}],
  items:[{t:'Newsletter da marca',b:'own'},{t:'Site e blog',b:'own'},{t:'Perfil do TikTok da marca',b:'own'},
   {t:'Anúncio nos Reels (Meta Ads)',b:'paid'},{t:'Campanha no Google Ads',b:'paid'},{t:'Creator pago a mostrar o produto',b:'paid'},{t:'Post impulsionado',b:'paid'},
   {t:'Meme de fãs que se torna viral',b:'earned'},{t:'Cliente que recomenda nos stories',b:'earned'},{t:'Avaliação de 5 estrelas no Google',b:'earned'}]},

 metricas:{type:'sort',t:'Útil ou vaidade?',q:'Objetivo: vender mais na loja online. Que métricas interessam?',lim:60,
  buckets:[{k:'u',t:'Útil',c:G},{k:'v',t:'Vaidade',c:P}],
  items:[{t:'Gostos no último post',b:'v'},{t:'Compras vindas do Instagram',b:'u'},{t:'Número de seguidores',b:'v'},
   {t:'Taxa de conversão do site',b:'u'},{t:'Visualizações de um Reel',b:'v'},{t:'Cliques no link para a loja',b:'u'},
   {t:'Clientes que voltam a comprar',b:'u'},{t:'Impressões de um anúncio',b:'v'}]},

 plano:{type:'form',t:'Mini plano',q:'Para a marca que te calhou. Guarda: pode servir no workshop.',lim:300,assign:'marcas',check:'smart',checkField:'obj',
  fields:[{k:'obj',l:'Objetivo SMART',ph:'Vender 40 jogos online até ao fim do mês',ta:true},{k:'c1',l:'Canal 1 e o papel dele',ph:'TikTok: dar a conhecer a loja'},
   {k:'c2',l:'Canal 2 e o papel dele',ph:'Newsletter: avisar dos jogos novos'},{k:'kpi',l:'KPI a acompanhar',ph:'compras vindas do TikTok'}],
  show:'<b>{A}</b><br>Objetivo: {obj}<br>Canal 1: {c1}<br>Canal 2: {c2}<br>KPI: {kpi}'},

 abt:{type:'form',t:'Escreve em 3 frases',q:'E… MAS… POR ISSO… para o produto que te calhou.',lim:150,assign:'produtos',vote:true,
  fields:[{k:'e',l:'E… (a situação)',ph:'Todos os dias carrego o telemóvel antes de sair'},{k:'mas',l:'MAS… (o conflito)',ph:'às 16h já estou sem bateria e sem mapa'},
   {k:'pi',l:'POR ISSO… (a ação)',ph:'trago sempre este powerbank no bolso'}],
  show:'<b>{A}</b>: {e}, mas {mas}. Por isso, {pi}.'},

 spine:{type:'order',t:'Ordena a história',q:'8 frases baralhadas. Ponham-nas por ordem.',lim:100},

 spinew:{type:'form',t:'A vossa Story Spine',q:'Um telemóvel por grupo: a história da vossa marca em 8 frases.',lim:480,assign:'marcas',group:true,vote:true,
  fields:SPINE_LAB.map((l,i)=>({k:'s'+i,l,ph:''})),
  show:'<b>{A}</b><br>'+SPINE_LAB.map((l,i)=>l+' {s'+i+'}').join('<br>')},

 gancho:{type:'form',t:'O melhor gancho',q:'A frase que abre o vídeo da tua marca.',lim:120,assign:'marcas',vote:true,check:'hook',
  fields:[{k:'t',l:'O gancho',ph:'Ninguém te conta isto sobre o pão de ontem…'}],show:'<b>{A}</b><br>«{t}»'},

 post:{type:'form',t:'Conta-o como história',q:'Reescreve o post que te calhou como uma pequena história.',lim:180,assign:'posts',vote:true,check:'hook',checkField:'g',
  fields:[{k:'g',l:'1.ª linha (o gancho)',ph:'Este Game Boy já teve três donos.'},{k:'h',l:'O que aconteceu (quem e o que correu mal)',ph:'O último deixou-o numa gaveta com um botão partido. Trocámos o botão.',ta:true},
   {k:'c',l:'O convite',ph:'Qual foi o teu primeiro jogo?'}],
  show:'<b>«{g}»</b><br>{h}<br>{c}'},

 slop:{type:'quiz',t:'Slop ou não?',lim:15},
 rgpd:{type:'quiz',t:'Pode ou não pode?',lim:15},
 quiz:{type:'quiz',t:'Quiz final',lim:20},
 ranking:{type:'rank',t:'Pódio final'},
 equipas:{type:'team',t:'Equipas do workshop'},
 wsala:{wk:true,type:'lobby',t:'Sala do workshop'},
 entrega:{wk:true,type:'deliver',t:'O trabalho da equipa',steps:[
  {t:'O brief',h:'brief',brief:1,s:'O que vos saiu nos dados. Toquem numa opção ou escrevam a vossa.',f:[
   {k:'marca',l:'Marca',h:'marca',ph:'Pizzaria',opts:['Pastelaria', 'Pizzaria', 'Restaurante', 'Supermercado do bairro', 'Ginásio', 'Cabeleireiro', 'Loja de roupa', 'Loja de desporto', 'Loja de telemóveis', 'Escola de condução']},
   {k:'heroi',l:'Herói da história',h:'heroi',ph:'Estudante universitário',opts:['Trabalhador de escritório', 'Estudante universitário', 'Pessoa reformada', 'Mãe com filhos pequenos', 'Casal jovem', 'Pai com filhos pequenos', 'Jovem no primeiro emprego', 'Grupo de amigos', 'Turista em Lisboa', 'Família com filhos', 'Pessoa que vive sozinha', 'Estudante do secundário']},
   {k:'conflito',l:'Conflito',h:'conflito',ph:'Pouco dinheiro',opts:['Não toma o pequeno-almoço', 'Falta de tempo de manhã', 'Pouco dinheiro', 'Quer um lanche rápido', 'Quer um sítio para conversar', 'Chega tarde a casa', 'Sem vontade de cozinhar', 'Não sabe onde jantar', 'Quer jantar com amigos', 'Pouco tempo para almoçar', 'Não sabe onde comer', 'Saudades de comida caseira', 'Quer celebrar uma data', 'Falta de tempo para compras', 'Esquece-se sempre de algo', 'Não gosta de filas', 'Quer comer melhor', 'Falta de motivação', 'Falta de tempo', 'Stress', 'Quer perder peso', 'Vergonha de começar', 'Tem uma entrevista de emprego', 'Vai a um casamento', 'Não gosta do cabelo', 'Não sabe o que vestir', 'Vem aí o inverno', 'Tem uma festa', 'Quer começar a correr', 'Não sabe que ténis escolher', 'Quer ficar em forma', 'Telemóvel partido', 'A bateria não dura', 'Não percebe de tecnologia', 'Não sabe que telemóvel escolher', 'Medo de conduzir', 'Depende dos transportes', 'Chumbou no exame']},
   {k:'canal',l:'Canal',h:'canal',ph:'Reel no Instagram',opts:['TikTok', 'Reel no Instagram', 'Stories no Instagram', 'Post no Instagram', 'Anúncio no Instagram', 'YouTube Shorts', 'Vídeo no YouTube', 'Post no Facebook', 'Email', 'WhatsApp']}]},
  {t:'A persona',h:'persona',ctx:['heroi','conflito'],s:'A pessoa por trás do herói. Escrevam como se a conhecessem.',f:[
   {k:'pnome',l:'Nome e idade',ph:'Inês, 19 anos'},
   {k:'pdor',l:'Que problema tem no dia a dia?',ph:'Mudou-se para Lisboa e ainda não conhece ninguém no curso.',ta:1},
   {k:'ponde',l:'Onde passa tempo online?',ph:'TikTok à noite e o grupo de WhatsApp da turma.'}]},
  {t:'O objetivo',ctx:['marca'],s:'O que a campanha tem de conseguir. Com um número e uma data.',f:[
   {k:'obj',l:'O que querem conseguir?',h:'objetivo',ph:'Levar 80 caloiros à aula experimental gratuita até 30 de outubro.',ta:1,chk:'smart'},
   {k:'kpi',l:'Que número vão acompanhar? (KPI)',h:'kpi',ph:'Inscrições feitas pelo link na bio.'}]},
  {t:'A história',h:'spine',ctx:['heroi','conflito','marca'],s:'Contem a história da persona com as vossas palavras. As etapas ajudam, mas não são obrigatórias: podem juntar, saltar ou mudar a ordem. A marca ajuda, o herói é a persona.',free:1,
   guide:[['Era uma vez…','quem é a persona e onde está','Apresentem a persona: quem é, que idade tem, onde vive ou estuda. Quem lê tem de conseguir imaginá-la.'],['Todos os dias…','a rotina dela','Mostrem a rotina normal da persona, antes de haver problema. É o ponto de partida da história.'],['Até que um dia…','o que muda: o conflito','Aparece o conflito: algo corre mal ou muda. É o momento que prende quem está a ver.'],['Por causa disso…','o que faz e o que se complica','O que a persona faz para resolver o problema e o que se complica pelo caminho. Pode acontecer mais do que uma vez.'],['Até que finalmente…','como se resolve: aqui entra a marca','A solução. É aqui que a marca entra, a ajudar a persona, sem passar a ser a heroína.'],['E desde então…','como ficou a vida dela','Como ficou a vida da persona depois. Mostrem a mudança: é a prova de que a marca ajudou.']],f:[
   {k:'hist',l:'A vossa história',ph:'Escrevam aqui a história, com as vossas palavras…',big:1}]},
  {t:'Gancho e peça',ctx:['canal'],s:'Como a história aparece no canal.',f:[
   {k:'gancho',l:'Gancho: a primeira frase que se ouve ou lê',h:'gancho',ph:'«Cheguei a Lisboa com duas malas e zero amigos.»',chk:'hook'},
   {k:'peca',l:'Como é a peça? (formato, duração, o que se vê)',h:'peca',ph:'Reel de 20 segundos, três cenas, legendas grandes, música calma.',ta:1},
   {k:'cta',l:'O que pedem às pessoas no fim?',h:'cta',ph:'Inscreve-te na aula grátis: link na bio.'}]}]},
 avaliacao:{wk:true,type:'evalw',t:'Avaliação do trabalho',
  crit:[['Persona','Percebe-se quem é e que problema tem.'],['Objetivo e KPI','Tem número, prazo e um KPI que o mede.'],['História','Há conflito e a persona muda no fim.'],['Gancho','Pararia o scroll.'],['Canal e peça','A peça respeita o canal e acaba com um pedido.'],['Originalidade','Foge ao cliché.']],
  rub:[['Só nome ou idade','Tem um problema','Problema concreto e onde está online'],['Vago','Tem número ou prazo','Número, prazo e KPI que mede o objetivo'],['Lista de factos','Tem conflito','Conflito, viragem e mudança no fim'],['Genérico','Desperta curiosidade','Pararia o scroll'],['Peça vaga ou fora do canal','Peça descrita e adequada','Respeita o formato e pede uma ação ligada ao objetivo'],['Cliché','Tem um pormenor próprio','Só esta marca podia contar isto']]},
 resultado:{wk:true,type:'result',t:'Resultado do workshop'},
 /* depois do workshop: a mesma metodologia aplicada ao trabalho de cada grupo (a versão deles da City School 2030) */
 tsala:{wk:true,type:'lobby'},
 historia:{wk:true,type:'story',path:'hist',t:'A história do vosso trabalho',sentT:'História enviada',sentS:'Guardem-na: é o esqueleto do vosso trabalho. Podem corrigir até ao fim da aula.',steps:[
  {t:'A empresa',s:'A empresa que o vosso grupo escolheu para o trabalho.',f:[
   {k:'emp',l:'Nome da empresa',ph:'City School'},
   {k:'faz',l:'O que faz, numa frase',ph:'Escola de línguas com três polos.'},
   {k:'trunfo',l:'O que já faz bem (o trunfo)',h:'trunfo',ph:'50 anos de confiança e professores certificados.',ta:1}]},
  {t:'O herói',h:'cliente',s:'O herói não é a empresa: é o cliente. A empresa é quem o ajuda.',f:[
   {k:'pnome',l:'Quem é o cliente? Nome e idade',ph:'Rita, 34 anos'},
   {k:'precisa',l:'O que precisa da empresa?',ph:'Inglês para as reuniões no trabalho.',ta:1}]},
  {t:'A história do trabalho',h:'spine',s:'Uma frase em cada linha. Cada linha é uma fase do vosso trabalho.',story:1,ctx:['emp','pnome'],f:[
   {k:'h1',l:'Era uma vez…',tag:'Fase 01 · As-Is: quem é',th:'asis',ph:'o cliente e a empresa onde vai'},
   {k:'h2',l:'Todos os dias…',tag:'Fase 01 · As-Is: como é hoje',th:'asis',ph:'como o cliente usa a empresa hoje'},
   {k:'h3',l:'Até que um dia…',tag:'Fase 01 · As-Is: o mercado',th:'asis',ph:'a concorrência ou a mudança que apareceu'},
   {k:'h4',l:'Por causa disso…',tag:'Fase 01 · As-Is: o gap',th:'gap',ph:'o que falta à empresa hoje'},
   {k:'h5',l:'Até que finalmente…',tag:'Fase 02 e 03 · To-Be e arquitetura',th:'tobe',ph:'o que a empresa passa a fazer'},
   {k:'h6',l:'E desde então…',tag:'Fase 04 · KPIs: o resultado',th:'kpi',ph:'como fica a vida do cliente'}]},
  {t:'A frase e o número',s:'O que fica na cabeça de quem vos ouve e como vão provar que resultou.',f:[
   {k:'frase',l:'A frase que resume o trabalho',ph:'De aulas para percursos.'},
   {k:'kpi',l:'Que número vai provar que resultou?',h:'kpi',ph:'Alunos que renovam o curso, medido todos os trimestres.',ta:1}]}]},

 /* aula do projeto: estruturar a ideia do trabalho (as quatro fases) e depois vendê-la com uma história */
 projeto:{wk:true,type:'proj',path:'proj',t:'O vosso projeto',dl:1,sentT:'Projeto guardado',sentS:'Podem continuar a corrigir. Transfiram o ficheiro para o terem no computador.',steps:[
  {part:'Parte 1 · Estruturar a ideia',t:'A empresa',h:'asis',s:'A empresa real que escolheram, o que já faz bem e o que lhe falta.',gh:'Perguntas para pensar',guide:[['Quem é a empresa?','o que faz e para quem','Pensem no que vende, a quem e onde. Uma frase chega.'],['O que já faz bem?','o trunfo','O que a distingue das outras: anos de experiência, qualidade, proximidade, preço…'],['O que lhe falta no digital?','o gap','Onde perde clientes ou tempo? O que ainda é feito à mão, em papel ou em sítios separados?']],f:[
   {k:'emp',l:'Nome da empresa',ph:'City School'},
   {k:'faz',l:'O que faz, numa frase',ph:'Escola de línguas com três polos.'},
   {k:'trunfo',l:'O que já faz bem (o trunfo)',h:'trunfo',ph:'Mais de 50 anos de confiança.',ta:1},
   {k:'gap',l:'O que lhe falta no digital (o gap)',h:'gap',ph:'Contactos, conteúdos e dados estão em sítios separados.',ta:1}]},
  {part:'Parte 1 · Estruturar a ideia',t:'Para onde vai',h:'tobe',s:'A ideia de transformação e a solução que fecha o gap.',gh:'Perguntas para pensar',guide:[['Como seria a empresa daqui a uns anos?','a visão','Imaginem a empresa a funcionar bem no digital. O que mudou para o cliente?'],['Que solução fecha o gap?','a solução','Uma plataforma, uma app, um serviço… Tem de responder ao gap que escreveram.'],['Que tecnologias e porquê?','pelo menos duas','IA, Big Data, IoT, realidade virtual ou metaverso, Web3 ou blockchain. Escolham as que resolvem o problema, não as que estão na moda.']],f:[
   {k:'visao',l:'A ideia numa frase (de… para…)',ph:'De aulas para percursos.'},
   {k:'solucao',l:'A solução digital',ph:'Uma plataforma que junta o website, a app do aluno e os relatórios.',ta:1},
   {k:'tecs',l:'As tecnologias e porquê',h:'disrupt',ph:'IA para apoiar os professores e Big Data para mostrar o progresso.',ta:1}]},
  {part:'Parte 1 · Estruturar a ideia',t:'Como se organiza',h:'arq',s:'O que o cliente vê e o que está por trás.',gh:'Perguntas para pensar',guide:[['Por onde entra o cliente?','os ecrãs e canais','Site, app, área de cliente, redes sociais… Onde é que o cliente encontra a solução?'],['Que conteúdos e dados?','o que circula','Que conteúdos a empresa cria e que dados recolhe para decidir melhor?'],['Como se liga tudo?','o percurso','Do primeiro contacto até o cliente voltar: que passos e onde acontecem?']],f:[
   {k:'ve',l:'O que o cliente vê (ecrãs e canais)',ph:'O website, a app do aluno e uma área para empresas.',ta:1},
   {k:'dados',l:'Os conteúdos e os dados por trás',ph:'Exercícios organizados por nível e os dados de progresso de cada aluno.',ta:1}]},
  {part:'Parte 1 · Estruturar a ideia',t:'Como se faz',h:'roadmap',s:'Os passos, por ordem, e como vão saber que resultou.',gh:'Perguntas para pensar',guide:[['Vale a pena um roadmap?','sim, mesmo curto','Mostra que a ideia é possível. Ainda não precisam de datas exatas: só o que vem primeiro e o que vem depois.'],['O que tem de existir primeiro?','a base','Normalmente os dados e a plataforma. A tecnologia mais avançada costuma vir depois.'],['Como sabem que resultou?','o KPI','Um número que se conta: clientes, inscrições, renovações, tempo poupado…']],f:[
   {k:'r1',l:'Primeiro…',ph:'Organizar os contactos e os dados.'},
   {k:'r2',l:'Depois…',ph:'Lançar a app do aluno.'},
   {k:'r3',l:'No fim…',ph:'Pôr a IA a ajudar os professores.'},
   {k:'kpi',l:'O número que prova que resultou (KPI)',h:'kpi',ph:'Alunos que renovam o curso, todos os trimestres.'}]},
  {part:'Parte 2 · Vender a ideia',t:'O herói',h:'cliente',s:'Como na atividade: o herói não é a empresa, é o cliente que vai sentir a mudança.',f:[
   {k:'pnome',l:'Quem é (nome e idade)',ph:'Rita, 34 anos'},
   {k:'pdor',l:'Que problema tem hoje com a empresa?',ph:'Vai às aulas, mas entre aulas não pratica nem vê progresso.',ta:1}]},
  {part:'Parte 2 · Vender a ideia',t:'A história',h:'spine',s:'A história do cliente antes e depois da vossa solução. As etapas ajudam, mas não são obrigatórias.',free:1,
   guide:[['Era uma vez…','quem é o cliente','Apresentem o cliente e a relação dele com a empresa.'],['Todos os dias…','como usa a empresa hoje','Mostrem como as coisas funcionam hoje, antes da vossa solução.'],['Até que um dia…','o gap aparece','O momento em que o problema se nota: algo corre mal ou falta.'],['Por causa disso…','o que se perde','O que o cliente perde e o que a empresa perde com isso.'],['Até que finalmente…','a vossa solução','É aqui que entra a solução digital, a ajudar o cliente.'],['E desde então…','o resultado','Como fica a vida do cliente depois. Se puderem, com o número que prova.']],f:[
   {k:'hist',l:'A vossa história',ph:'Escrevam aqui a história, com as vossas palavras…',big:1}]},
  {part:'Parte 2 · Vender a ideia',t:'O pitch',s:'O que vão dizer para vender a ideia.',gh:'Perguntas para pensar',guide:[['Como começam?','o gancho','A primeira frase da apresentação. Tem de fazer a sala prestar atenção.'],['O que querem que fique?','a frase','A ideia toda numa frase curta, para se lembrarem dela depois.'],['O que prometem?','a prova','O resultado que a solução traz, com um número.']],f:[
   {k:'gancho',l:'Gancho (a primeira frase da apresentação)',h:'gancho',ph:'A Rita pagou um ano de aulas e não sabia se tinha aprendido.',ta:1},
   {k:'frase',l:'A frase que fica',ph:'Uma frase curta que fique na cabeça.'},
   {k:'prova',l:'O que prometem, com um número',ph:'Mais alunos a renovar o curso no primeiro ano.',ta:1}]}]},
 votacao:{wk:true,type:'rate',t:'Votação dos pitches',pitch:120,
  crit:[['História','Prendeu-nos do início ao fim.'],['Gancho e peça','Parávamos o scroll para ver.'],['Apresentação','Clara e convincente.']]}
};
/* workshop: cada marca tem os seus heróis e conflitos, para o sorteio fazer sempre sentido */
window.WK_BRIEF={'Pastelaria':{h:["Trabalhador de escritório", "Estudante universitário", "Pessoa reformada", "Mãe com filhos pequenos", "Casal jovem"],c:["Não toma o pequeno-almoço", "Falta de tempo de manhã", "Pouco dinheiro", "Quer um lanche rápido", "Quer um sítio para conversar"]},'Pizzaria':{h:["Estudante universitário", "Casal jovem", "Pai com filhos pequenos", "Jovem no primeiro emprego", "Grupo de amigos"],c:["Pouco dinheiro", "Chega tarde a casa", "Sem vontade de cozinhar", "Não sabe onde jantar", "Quer jantar com amigos"]},'Restaurante':{h:["Casal jovem", "Trabalhador de escritório", "Turista em Lisboa", "Família com filhos", "Pessoa reformada"],c:["Pouco tempo para almoçar", "Não sabe onde comer", "Saudades de comida caseira", "Quer celebrar uma data", "Pouco dinheiro"]},'Supermercado do bairro':{h:["Pessoa reformada", "Mãe com filhos pequenos", "Pessoa que vive sozinha", "Estudante universitário", "Trabalhador de escritório"],c:["Falta de tempo para compras", "Pouco dinheiro", "Esquece-se sempre de algo", "Não gosta de filas", "Quer comer melhor"]},'Ginásio':{h:["Trabalhador de escritório", "Estudante universitário", "Mãe com filhos pequenos", "Pessoa reformada", "Jovem no primeiro emprego"],c:["Falta de motivação", "Falta de tempo", "Stress", "Quer perder peso", "Vergonha de começar"]},'Cabeleireiro':{h:["Jovem no primeiro emprego", "Estudante universitário", "Pessoa reformada", "Mãe com filhos pequenos", "Trabalhador de escritório"],c:["Tem uma entrevista de emprego", "Vai a um casamento", "Falta de tempo", "Não gosta do cabelo", "Pouco dinheiro"]},'Loja de roupa':{h:["Estudante universitário", "Jovem no primeiro emprego", "Estudante do secundário", "Mãe com filhos pequenos", "Trabalhador de escritório"],c:["Não sabe o que vestir", "Tem uma entrevista de emprego", "Pouco dinheiro", "Vem aí o inverno", "Tem uma festa"]},'Loja de desporto':{h:["Estudante do secundário", "Jovem no primeiro emprego", "Pai com filhos pequenos", "Pessoa reformada", "Trabalhador de escritório"],c:["Quer começar a correr", "Não sabe que ténis escolher", "Pouco dinheiro", "Falta de motivação", "Quer ficar em forma"]},'Loja de telemóveis':{h:["Pessoa reformada", "Estudante do secundário", "Estudante universitário", "Trabalhador de escritório", "Pai com filhos pequenos"],c:["Telemóvel partido", "A bateria não dura", "Não percebe de tecnologia", "Pouco dinheiro", "Não sabe que telemóvel escolher"]},'Escola de condução':{h:["Estudante do secundário", "Estudante universitário", "Jovem no primeiro emprego", "Mãe com filhos pequenos", "Trabalhador de escritório"],c:["Pouco dinheiro", "Medo de conduzir", "Falta de tempo", "Depende dos transportes", "Chumbou no exame"]}};
window.WK_CANAIS=["TikTok", "Reel no Instagram", "Stories no Instagram", "Post no Instagram", "Anúncio no Instagram", "YouTube Shorts", "Vídeo no YouTube", "Post no Facebook", "Email", "WhatsApp"];
/* workshop: campos, progresso e sugestões de nota (as sugestões só orientam: a nota é do professor) */
window.WK={
 fields:()=>ACT.entrega.steps.flatMap(s=>s.f),
 filled:f=>{f=f||{};return WK.fields().filter(x=>String(f[x.k]||'').trim()).length},
 line:(lab,t)=>{t=String(t||'').trim();const a=lab.replace(/…$/,'').toLowerCase();if(t.toLowerCase().startsWith(a))t=t.slice(a.length).replace(/^[\s.…,:]+/,'');return t},
 words:t=>String(t||'').trim().split(/\s+/).filter(Boolean).length,
 story:f=>{f=f||{};return String(f.hist||['s1','s2','s3','s4','s5','s6','s7','s8'].map(k=>String(f[k]||'').trim()).filter(Boolean).join(' ')).trim()},
 sugg(f){f=f||{};const has=k=>!!String(f[k]||'').trim(),n=a=>a.filter(Boolean).length;
  const sm=n((smartCheck(f.obj||'')||[]).map(x=>x[1])),hk=has('gancho')?n((hookCheck(f.gancho||'')||[]).map(x=>x[1])):0,ht=WK.story(f),hw=WK.words(ht),hs=ht.split(/[.!?…\n]+/).filter(x=>x.trim().length>3).length;
  return [
   !has('pnome')&&!has('pdor')?1:has('pdor')&&has('ponde')&&WK.words(f.pdor)>=5?5:has('pdor')?3:1,
   sm>=4&&has('kpi')?5:sm>=2?3:1,
   hw>=60&&hs>=5?5:hw>=25&&hs>=3?3:hw?2:1,
   hk>=3?5:hk===2?4:hk===1?2:1,
   has('peca')&&WK.words(f.peca)>=6&&has('cta')?5:has('peca')?3:1,
   0]}
};
/* glossário: o «?» ao lado de cada termo técnico, nos telemóveis */
window.GLOSS={
 brief:['O brief','O ponto de partida da campanha: a marca, o herói, o problema dele e o canal onde a história vai aparecer.'],
 marca:['A marca','A empresa ou o negócio que faz a campanha. Na história, a marca ajuda o herói, mas não é o herói.'],
 heroi:['O herói','A pessoa no centro da história. É o cliente, não a marca: quem vê tem de se rever nele.'],
 conflito:['O conflito','O problema que o herói tem. Sem conflito não há história: é o que faz as pessoas quererem saber como acaba.'],
 canal:['O canal','Onde a campanha aparece: TikTok, Instagram, YouTube, email… Cada canal tem o seu formato e a sua duração.'],
 persona:['A persona','Uma pessoa inventada, mas realista, que representa o vosso público: nome, idade, rotina e o problema que tem.'],
 objetivo:['Objetivo SMART','O que a campanha tem de conseguir, dito de forma concreta: com um número, um prazo e algo que se possa medir. Ex.: 80 inscrições até 30 de outubro.'],
 kpi:['KPI','Indicador-chave de desempenho: o número que acompanham para saber se está a resultar. Ex.: inscrições feitas pelo link.'],
 spine:['Story Spine','Um esqueleto para contar histórias: Era uma vez… Todos os dias… Até que um dia… Por causa disso… Até que finalmente… E desde então… Serve de guia, não de formulário.'],
 gancho:['O gancho','A primeira frase ou imagem. Tem de fazer a pessoa parar o scroll logo no primeiro segundo.'],
 peca:['A peça','O conteúdo em si: o vídeo, o post ou o email. Digam o formato, a duração e o que se vê.'],
 cta:['O pedido final (CTA)','Call to action: o que pedem às pessoas no fim. Ex.: «Inscreve-te na aula grátis: link na bio.»'],
 trunfo:['O trunfo','O que a empresa já faz bem e a distingue das outras. Na City School: 50 anos de confiança.'],
 cliente:['O herói é o cliente','No trabalho, o herói não é a empresa: é o cliente. A empresa é quem o ajuda a resolver o problema.'],
 asis:['Auditoria As-Is','O retrato da empresa hoje: quem é, como funciona, o mercado e o que falta. «As-Is» quer dizer «como está».'],
 gap:['O gap digital','A diferença entre o que a empresa faz hoje e o que devia fazer. É o problema que o vosso trabalho resolve.'],
 tobe:['Estratégia To-Be','Para onde a empresa deve ir. «To-Be» quer dizer «como deve ficar»: a visão e a solução digital. A arquitetura mostra como essa solução se organiza.'],
 arq:['Arquitetura de Informação','Como a solução se organiza: o que o cliente vê (site, app, canais), os conteúdos e os dados por trás, e como tudo se liga.'],
 disrupt:['Tecnologias disruptivas','Tecnologias que mudam a forma de trabalhar: IA, Big Data, IoT, realidade virtual ou metaverso, Web3 ou blockchain. O trabalho pede pelo menos duas.'],
 roadmap:['Roadmap','O plano por etapas: o que se faz primeiro e o que vem depois.']
};
/* projeto: o ficheiro .txt (editável) e a leitura de volta, para continuarem no telemóvel ou no computador */
window.PJ={
 head:'Podem editar este ficheiro. Escrevam por baixo de cada linha que acaba em dois pontos e não apaguem essas linhas: assim podem voltar a abri-lo no telemóvel ou no computador.',
 txt(d,f,nm){f=f||{};const L=[],dt=new Date();let pt='';
  L.push((d.t||'O vosso projeto').toUpperCase()+(nm?' · '+nm:''));L.push('Transferido a '+dt.toLocaleDateString('pt-PT')+', '+dt.toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}));L.push(PJ.head);
  d.steps.forEach((s,i)=>{if(s.part&&s.part!==pt){pt=s.part;L.push('','','== '+s.part.toUpperCase()+' ==')}L.push('','# '+(i+1)+'. '+s.t.toUpperCase());s.f.forEach(x=>{L.push('',x.l+':',String(f[x.k]||'').trim())})});
  return L.join('\r\n')+'\r\n'},
 parse(d,text){const n=s=>String(s||'').normalize('NFC').trim().replace(/\s*:$/,'').toLowerCase(),F={};d.steps.forEach(s=>s.f.forEach(x=>{F[n(x.l)]=x.k}));
  const out={};let cur=null,buf=[];const flush=()=>{if(cur){out[cur]=buf.join('\n').replace(/^\s+|\s+$/g,'')}buf=[]};
  String(text||'').replace(/^﻿/,'').split(/\r?\n/).forEach(line=>{const t=line.trim();
   if(/:\s*$/.test(t)&&F[n(t)]){flush();cur=F[n(t)];return}
   if(/^#\s*\d+\.\s/.test(t)||/^==.*==$/.test(t)){flush();cur=null;return}
   if(cur)buf.push(line.replace(/\s+$/,''))});
  flush();return out}
};
/* projeto: documento Word com a estrutura do relatório (gerado no browser, sem serviços externos) */
PJ.docx=(d,f,nm)=>{f=f||{};const g=k=>String(f[k]||'').trim();
 const X=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const run=(t,o={})=>String(t).split('\n').map((l,i)=>(i?'<w:r><w:br/></w:r>':'')+'<w:r><w:rPr>'+(o.b?'<w:b/>':'')+(o.i?'<w:i/>':'')+(o.c?'<w:color w:val="'+o.c+'"/>':'')+(o.sz?'<w:sz w:val="'+o.sz+'"/>':'')+'</w:rPr><w:t xml:space="preserve">'+X(l)+'</w:t></w:r>').join('');
 const P=(t,st,o)=>'<w:p>'+(st?'<w:pPr><w:pStyle w:val="'+st+'"/></w:pPr>':'')+run(t,o)+'</w:p>';
 const H1=t=>P(t,'Heading1'),H2=t=>P(t,'Heading2');
 const HINT=t=>P(t,'',{i:1,c:'8A8A8A'});
 const V=(k,hint)=>g(k)?P(g(k)):HINT(hint);
 const LB=(l,k,hint)=>'<w:p>'+run(l+': ',{b:1})+(g(k)?run(g(k)):run(hint,{i:1,c:'8A8A8A'}))+'</w:p>';
 const BR='<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
 const cell=(t,w,o={})=>'<w:tc><w:tcPr><w:tcW w:w="'+w+'" w:type="dxa"/>'+(o.fill?'<w:shd w:val="clear" w:color="auto" w:fill="'+o.fill+'"/>':'')+'</w:tcPr>'+String(t).split('\n\n').map(x=>'<w:p>'+run(x,o)+'</w:p>').join('')+'</w:tc>';
 const TB=(rows,ws,hd=[0])=>'<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(b=>'<w:'+b+' w:val="single" w:sz="4" w:color="BFBFBF"/>').join('')+'</w:tblBorders><w:tblCellMar><w:top w:w="80" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+ws.map(w=>'<w:gridCol w:w="'+w+'"/>').join('')+'</w:tblGrid>'+rows.map((r,i)=>'<w:tr>'+r.map((c,j)=>cell(c,ws[j],hd.includes(i)?{b:1,fill:'E6F4EC'}:(c.startsWith('(')?{i:1,c:'8A8A8A'}:{}))).join('')+'</w:tr>').join('')+'</w:tbl>'+P('');
 const emp=g('emp')||'A empresa',dt=new Date().toLocaleDateString('pt-PT');
 const sum=[g('emp')&&g('faz')?g('emp')+': '+g('faz').replace(/\.$/,'')+'.':'',g('gap')?'Hoje, o problema é este: '+g('gap').replace(/\.$/,'')+'.':'',g('solucao')?'Propomos '+g('solucao').charAt(0).toLowerCase()+g('solucao').slice(1).replace(/\.$/,'')+'.':'',g('tecs')?'Tecnologias: '+g('tecs').replace(/\.$/,'')+'.':'',g('kpi')?'Vamos medir o sucesso com: '+g('kpi').replace(/\.$/,'')+'.':''].filter(Boolean).join(' ');
 const B=[
  P(emp+' 2030','Title'),P('Relatório de consultoria tecnológica · Transformação digital','Subtitle'),P(''),
  '<w:p>'+run('Grupo: ',{b:1})+(nm?run(nm):run('(nome do grupo)',{i:1,c:'8A8A8A'}))+'</w:p>',
  '<w:p>'+run('Data: ',{b:1})+run(dt)+'</w:p>',P(''),
  g('frase')?P('«'+g('frase').replace(/^[«"“]+|[»"”]+$/g,'')+'»','Quote'):HINT('(A frase que fica: a ideia toda numa frase.)'),
  BR,
  H1('Sumário executivo'),sum?P(sum):HINT('(O trabalho todo numa página: o problema, a solução, as tecnologias e o resultado esperado.)'),HINT('Reescrevam o sumário no fim, quando o relatório estiver pronto. O relatório tem no máximo 15 páginas.'),
  H1('1. Enquadramento'),H2('1.1 Digitalizar ou transformar?'),HINT('(Expliquem a diferença: digitalizar muda o formato; transformar muda a forma de trabalhar e a experiência do cliente.)'),H2('1.2 Maturidade digital'),HINT('(O que é maturidade digital e porque é importante para esta empresa.)'),
  H1('2. Diagnóstico As-Is'),H2('2.1 Situação atual'),LB('A empresa','emp','(nome)'),LB('O que faz','faz','(o que vende, a quem e onde)'),LB('O que já faz bem','trunfo','(o trunfo)'),
  H2('2.2 Maturidade digital por dimensão'),TB([['Dimensão','O que já existe','O que falta'],['Conteúdos','(…)','(…)'],['Experiência do cliente','(…)','(…)'],['Comercial e marketing','(…)','(…)'],['Operação','(…)','(…)'],['Dados e decisão','(…)','(…)']],[2400,3300,3300]),
  H2('2.3 O gap digital'),V('gap','(O que falta à empresa no digital: onde perde clientes, tempo ou dados.)'),g('pdor')?'<w:p>'+run('Como o cliente o sente: ',{b:1})+run(g('pdor'))+'</w:p>':'',
  H2('2.4 SWOT'),TB([['Forças','Fraquezas'],[g('trunfo')||'(…)',g('gap')||'(…)'],['Oportunidades','Ameaças'],['(…)','(…)']],[4500,4500],[0,2]),
  H1('3. Estratégia To-Be'),H2('3.1 A visão'),V('visao','(A ideia numa frase: de… para…)'),H2('3.2 Proposta de valor'),HINT('(O que o cliente ganha com a transformação. Se houver mais de um público, um parágrafo para cada.)'),
  H2('3.3 A solução'),V('solucao','(A solução digital que fecha o gap.)'),H2('3.4 Tecnologias escolhidas'),V('tecs','(Pelo menos duas tecnologias e porque resolvem o problema.)'),H2('3.5 Modelo de negócio'),HINT('(Novos produtos, serviços ou fontes de receita que a solução permite.)'),
  H1('4. Arquitetura de informação'),H2('4.1 O que o cliente vê'),V('ve','(Ecrãs e canais: site, app, área de cliente, redes…)'),H2('4.2 Conteúdos e dados'),V('dados','(Que conteúdos a empresa cria e que dados recolhe.)'),H2('4.3 Fluxo de informação'),HINT('(Do primeiro contacto até o cliente voltar: que informação passa de etapa em etapa.)'),
  H1('5. A tecnologia na prática'),H2('5.1 Exemplo: '+(g('pnome')||'o percurso de um cliente')),g('hist')?P(g('hist')):HINT('(A história do cliente antes e depois da solução.)'),H2('5.2 Protótipo'),HINT('(Os ecrãs principais na perspetiva do cliente, navegáveis ou simulados. Coloquem aqui as imagens.)'),
  H1('6. Roadmap de implementação'),H2('6.1 Fases'),TB([['Fase','O que se faz'],['1. Primeiro',g('r1')||'(…)'],['2. Depois',g('r2')||'(…)'],['3. No fim',g('r3')||'(…)']],[2400,6600]),
  H2('6.2 KPIs'),LB('O número que prova que resultou','kpi','(um número que se conta)'),LB('O que prometemos','prova','(o resultado, com um número)'),H2('6.3 Riscos e como se evitam'),TB([['Risco','Como se evita'],['(…)','(…)'],['(…)','(…)']],[4500,4500]),H2('6.4 Governança'),HINT('(Regras para os dados e para a tecnologia: o que se automatiza e o que fica nas pessoas.)'),
  H1('Conclusão'),g('frase')?P('«'+g('frase').replace(/^[«"“]+|[»"”]+$/g,'')+'»','Quote'):'',HINT('(O que fica e porque a empresa deve avançar.)'),
  H1('Anexo · O pitch'),LB('Gancho','gancho','(a primeira frase da apresentação)'),LB('A frase que fica','frase','(…)'),LB('O que prometemos','prova','(…)')
 ].join('');
 const doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+B+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>';
 const sty='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:lang w:val="pt-PT"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="140" w:line="288" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'+
  '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'+
  '<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:before="2400" w:after="200"/></w:pPr><w:rPr><w:b/><w:color w:val="0E8A4F"/><w:sz w:val="64"/></w:rPr></w:style>'+
  '<w:style w:type="paragraph" w:styleId="Subtitle"><w:name w:val="Subtitle"/><w:basedOn w:val="Normal"/><w:rPr><w:color w:val="555555"/><w:sz w:val="30"/></w:rPr></w:style>'+
  '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="480" w:after="160"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:color w:val="0E8A4F"/><w:sz w:val="34"/></w:rPr></w:style>'+
  '<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="280" w:after="100"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:color w:val="222222"/><w:sz w:val="26"/></w:rPr></w:style>'+
  '<w:style w:type="paragraph" w:styleId="Quote"><w:name w:val="Quote"/><w:basedOn w:val="Normal"/><w:pPr><w:spacing w:before="200" w:after="200"/></w:pPr><w:rPr><w:i/><w:color w:val="0E8A4F"/><w:sz w:val="30"/></w:rPr></w:style></w:styles>';
 const F={'[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',
  '_rels/.rels':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
  'word/_rels/document.xml.rels':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
  'word/document.xml':doc,'word/styles.xml':sty};
 return PJ.zip(F)};
/* zip sem compressão (suficiente para o Word abrir) */
PJ.zip=files=>{const enc=new TextEncoder(),T=PJ._crc||(PJ._crc=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})());
 const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=T[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
 const parts=[],cent=[];let off=0;
 const u16=v=>[v&255,(v>>>8)&255],u32=v=>[v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255];
 Object.keys(files).forEach(name=>{const nb=enc.encode(name),db=enc.encode(files[name]),c=crc(db);
  const h=new Uint8Array([...u32(0x04034b50),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(db.length),...u32(db.length),...u16(nb.length),...u16(0)]);
  parts.push(h,nb,db);
  cent.push(new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(db.length),...u32(db.length),...u16(nb.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),nb);
  off+=h.length+nb.length+db.length});
 const cs=cent.reduce((a,b)=>a+b.length,0),n=Object.keys(files).length;
 const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(n),...u16(n),...u32(cs),...u32(off),...u16(0)]);
 return new Blob([...parts,...cent,end],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})};
window.ACTS=Object.keys(ACT).map(id=>({id,t:ACT[id].t}));

window.ASSIGN={
 posts:['Nova coleção de inverno. 20% de desconto até domingo.','Abrimos um novo ginásio. Primeira semana grátis.','O nosso café tem agora leite de aveia.','Já podes encomendar pela app. Entregas em 30 minutos.','Novos ténis feitos com plástico reciclado.','Workshop de cerâmica no sábado. Inscrições abertas.'],
 marcas:['Loja de bicicletas','Festival de música','App de entregas de comida','Ginásio low-cost','Marca de ténis sustentáveis','Café perto da faculdade','Estúdio de pilates','Livraria independente','Loja online de plantas','App de transportes'],
 produtos:['Powerbank','Garrafa reutilizável','App para dividir contas','Auriculares sem fios','Sapatilhas de corrida','Cartão de transporte']
};

window.SPINE=[
 'Era uma vez uma estudante de Braga que fazia vídeos de cozinha económica para ninguém ver.',
 'Todos os dias publicava às 19h e recebia, no máximo, três gostos.',
 'Até que um dia mostrou, sem filtros, o jantar de 2 € que fez quando o dinheiro acabou.',
 'Por causa disso, o vídeo foi partilhado por colegas de casa e por outros estudantes.',
 'Por causa disso, começaram a pedir receitas para o fim do mês e a enviar as suas próprias.',
 'Por causa disso, uma marca de supermercado quis patrocinar a série.',
 'Até que finalmente a série chegou aos 100 mil seguidores sem perder a honestidade.',
 'E desde então, cada receita começa com a mesma frase: «Hoje o orçamento é de 2 €.»'
];

const SG=['Slop','Tem substância'],PN=['Pode','Não pode'];
window.QSETS={
 slop:[
  {q:'«Pronto para levar o teu jogo a outro nível?»',o:SG,a:0,why:'Abertura vazia: serve a qualquer marca do mundo.'},
  {q:'«O Game Boy da foto chegou ontem de Braga: 45 €, botões originais e um risco no ecrã que te mostramos no vídeo.»',o:SG,a:1,why:'Tem lugar, número e um defeito admitido. Só esta loja podia ter escrito isto.'},
  {q:'«Acreditamos que jogar é muito mais do que um passatempo.»',o:SG,a:0,why:'Valores de cartaz, sem prova nem opinião própria.'},
  {q:'«Jogos únicos, cheios de nostalgia e emoção.»',o:SG,a:0,why:'Adjetivos sem prova. Que jogos? Que emoção?'},
  {q:'«O Rui trouxe 30 jogos da coleção do tio. Sábado às 18h estão todos na loja, a 5 € cada.»',o:SG,a:1,why:'Uma pessoa, um número, um dia e uma hora.'},
  {q:'«Visita-nos e descobre o jogo perfeito para ti!»',o:SG,a:0,why:'Fecho genérico: sem dia, sem hora, sem motivo. Troca o nome da loja e continua a funcionar.'}],
 rgpd:[
  {q:'Enviar a newsletter a quem deixou o email só para participar num passatempo.',o:PN,a:1,why:'Finalidade: os dados só servem para aquilo que disseste. Para a newsletter, pede consentimento à parte.'},
  {q:'Pôr a caixa «Aceito receber novidades» já marcada no formulário.',o:PN,a:1,why:'O consentimento tem de ser ativo. Caixas já marcadas não valem.'},
  {q:'Uma creator mostra um produto que lhe pagaram para mostrar, com «parceria paga» bem visível.',o:PN,a:0,why:'Pode: tem de se ver que é publicidade, e aqui vê-se.'},
  {q:'Usar a foto de um cliente num anúncio sem lhe pedir autorização.',o:PN,a:1,why:'Imagem de uma pessoa é um dado pessoal: precisa de autorização.'},
  {q:'Um cliente pede para apagar os seus dados e a loja apaga-os.',o:PN,a:0,why:'Pode e deve: é um direito da pessoa.'},
  {q:'Publicar a imagem de um «cliente satisfeito» feita com IA, sem dizer que é IA.',o:PN,a:1,why:'Se parece real e pode enganar, tem de ser assinalado.'}],
 quiz:[
  {q:'Na época da produção (até 1920), qual era a lógica das empresas?',o:['Fazer muito e barato','Ouvir primeiro o cliente','Criar comunidade online','Personalizar ofertas'],a:0,why:'Ford, 1922: «Qualquer cor, desde que seja preto.»'},
  {q:'Fazer um inquérito teu a 10 estudantes dá dados…',o:['Secundários','Primários','Ganhos','De vaidade'],a:1,why:'Primários: recolhes tu, para a tua pergunta. Os secundários já existem (INE, Pordata…).'},
  {q:'Qual é a ordem certa?',o:['Posicionar, segmentar, escolher','Segmentar, escolher o público-alvo, posicionar','Escolher, posicionar, segmentar','Segmentar, posicionar, escolher'],a:1,why:'Primeiro divides o mercado, depois escolhes quem servir e só então decides o lugar na cabeça dessa pessoa.'},
  {q:'Nos 4Ps, o que é a «Praça»?',o:['O preço','Onde e como a pessoa compra','O anúncio','A embalagem'],a:1,why:'Produto, Preço, Praça e Promoção.'},
  {q:'Um fã que fala da marca nos stories, sem lhe pagarem, é um meio…',o:['Próprio','Pago','Ganho','Alugado'],a:2,why:'Ganho é o que os outros dizem de nós sem pagarmos.'},
  {q:'Qual destes objetivos é SMART?',o:['Ter mais seguidores','Chegar aos 5 000 seguidores no TikTok até 30 de junho','Ficar famoso','Postar muito'],a:1,why:'Tem número e prazo: dá para medir.'},
  {q:'Um vídeo teve 2 milhões de views e só 3 vendas. Aqui as views são…',o:['O melhor KPI','Uma métrica de vaidade','Um dado secundário','Um gancho'],a:1,why:'Sobem mas não dizem se o objetivo está mais perto.'},
  {q:'Na Story Spine, que frase vem logo a seguir a «Todos os dias…»?',o:['Por causa disso…','E desde então…','Até que um dia…','Até que finalmente…'],a:2,why:'A rotina quebra-se com «Até que um dia…».'},
  {q:'Num reel, onde tem de estar o gancho?',o:['No fim, como surpresa','Nos primeiros segundos','Na legenda','Nas hashtags'],a:1,why:'Se o primeiro segundo não prender, ninguém chega à história.'},
  {q:'Qual destas frases mostra em vez de dizer?',o:['Somos sustentáveis','A melhor qualidade do mercado','Este Game Boy já teve três donos','Jogos únicos e com estilo'],a:2,why:'Um facto concreto mostra; um adjetivo só diz.'},
  {q:'No Instagram, que parte da legenda se vê antes do «… mais»?',o:['A primeira linha','A última linha','As hashtags','O convite'],a:0,why:'Por isso a primeira linha tem de ser o gancho.'},
  {q:'Uma creator recebeu dinheiro para mostrar um produto. O que tem de fazer?',o:['Nada, se gostar do produto','Assinalar que é publicidade, de forma visível','Pôr #pub no fim de 30 hashtags','Pedir autorização à CNPD'],a:1,why:'Tem de se ver que é publicidade: «#pub» ou «parceria paga», bem visível.'}]
};

/* utilitários partilhados */
const hsh=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
/* as marcas da turma (nuvem do início) passam a ser as marcas sorteadas nas atividades */
window.POOL=window.POOL||null;
/* a mesma marca escrita de formas diferentes (Nike, nike, NIKE, Coca-Cola, coca cola) conta como uma só */
window.bkey=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'');
window.bpretty=v=>{let best='',n=-1;Object.keys(v).forEach(t=>{const sc=v[t]*10+(/[A-Z]/.test(t)?1:0);if(sc>n){n=sc;best=t}});return best};
window.bmerge=list=>{const c={};list.forEach(x=>{const t=String(x).trim().replace(/\s+/g,' ');const k=bkey(t);if(!k)return;c[k]=c[k]||{v:{},n:0};c[k].n++;c[k].v[t]=(c[k].v[t]||0)+1});Object.values(c).forEach(o=>o.t=bpretty(o.v));return c};
window.poolFrom=w=>Object.values(bmerge(Object.values(w||{}))).sort((a,b)=>b.n-a.n).slice(0,12).map(x=>x.t);
window.assignList=a=>a==='marcas'&&Array.isArray(POOL)&&POOL.length>=3?POOL:ASSIGN[a];
window.assignFor=(id,pid)=>{const a=ACT[id]&&ACT[id].assign;if(!a)return '';const L=assignList(a);return L[hsh(pid+a)%L.length]};
window.formText=(id,f,A)=>{const d=ACT[id];const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 return d.show.replace(/\{(\w+)\}/g,(m,k)=>k==='A'?e(A||''):(f&&f[k]?e(f[k]):'…'))};
window.formChecks=(id,f)=>{const d=ACT[id];if(!d.check)return null;const t=(f||{})[d.checkField||'t']||'';return d.check==='smart'?smartCheck(t):hookCheck(t)};
window.formFilled=(id,f)=>ACT[id].fields.filter(x=>f&&String(f[x.k]||'').trim()).length;
})();
