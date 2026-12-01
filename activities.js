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
  crit:[['Persona','Percebe-se quem é, o problema concreto e onde a encontrar.'],['Objetivo e KPI','Número, prazo e um KPI que mede esse objetivo.'],['História','Rotina, conflito, a marca a ajudar e uma mudança no fim.'],['Gancho','Curto, concreto e cria curiosidade.'],['Canal e peça','Segue o canal, bem descrita, com um pedido claro.']],
  rub:[['Sem problema ou ilegível','Tem problema, mas vago','Concreto e onde está online'],['Sem número','Número, mas falta prazo ou KPI certo','Número, prazo e KPI certo'],['Só etapas, sem conflito ou anúncio','Conflito, mas a marca não ajuda ou é curta','Conflito, viragem, ajuda da marca e mudança'],['Slogan ou pergunta genérica','Concreto ou curioso','Concreto, curioso e ligado à história'],['Pouco descrita ou fora do canal','Descrita, falta o essencial ou o onde/como','Formato do canal, detalhe e pedido claro']]},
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

 votacao:{wk:true,type:'rate',t:'Votação dos pitches',pitch:180,
  crit:[['História','Prendeu-nos do início ao fim.'],['Gancho e peça','Parávamos o scroll para ver.'],['Apresentação','Clara e convincente.'],['Originalidade','Nunca tínhamos visto isto.']]}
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
 roadmap:['Roadmap','O plano por etapas: o que se faz primeiro e o que vem depois.']
};
/* avaliação automática do trabalho do workshop (sem IA): regras sobre o texto, com motivo para cada nota */
(()=>{
 const N=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 const T=s=>String(s||'').trim();
 const toks=s=>N(s).match(/[a-z0-9]+/g)||[];
 const SW=new Set('o a os as um uma uns umas de do da dos das em no na nos nas num numa por pelo pela para pra com sem que e ou mas se ao aos ele ela eles elas eu tu nos me te lhe lhes seu sua seus suas meu minha teu tua nao ja mais muito muita como quando onde todos todas dia dias foi era ser estar esta tem ter vai faz isso este esse essa isto aquilo la ali aqui depois antes entao ate tambem so sempre nunca porque cada ainda vez anos ano tinha estava ficou fica foi sao sou e'.split(' '));
 /* texto a sério: tem palavras de ligação do português e não é só repetição */
 const real=s=>{const w=toks(s);if(!w.length)return false;if(w.some(x=>/(.)\1\1/.test(x)))return false;const vg=w.filter(x=>!/[aeiou]/.test(x)&&!/^\d+$/.test(x)).length/w.length;if(w.length<3)return vg===0&&w.every(x=>x.length>1);const sw=w.filter(x=>SW.has(x)).length/w.length,u=new Set(w).size/w.length;return sw>=(w.length<14?.06:.12)&&vg<.25&&(w.length<20||u>=.38)};
 const nw=s=>toks(s).length;
 const stem=w=>w.length>5?w.slice(0,5):w;
 const content=s=>toks(s).filter(w=>w.length>3&&!SW.has(w)).map(stem);
 const SYN=[[/solid|sozinh/,'sozinho sozinha solidao ninguem amigos'],[/stress|ansied|nervos/,'stress ansiedade nervoso pressao exames cansado'],[/tempo|pressa/,'tempo pressa correr corrida atrasado minutos'],[/dinheiro|barat|caro/,'dinheiro caro barato euros orcamento poupar'],[/bateria/,'bateria carregar desligou descarregado morreu'],[/pequeno-almoco|fome|lanche/,'fome comer pequeno almoco lanche cafe'],[/jantar|cozinh|comer|almoc|comida/,'jantar comer cozinhar fome comida almoco refeicao'],[/peso|forma|motiva/,'peso quilos dieta forma ginasio treino motivacao'],[/vergonha/,'vergonha timido envergonhado'],[/entrevista|emprego/,'entrevista emprego trabalho curriculo'],[/cabelo/,'cabelo corte penteado espelho'],[/vestir|casamento|festa|inverno/,'roupa vestir armario frio festa casamento'],[/correr|tenis/,'correr corrida tenis treino'],[/conduz|transport|exame|chumb/,'conduzir carro carta autocarro metro comboio transportes exame chumbou'],[/filas?/,'fila filas esperar espera'],[/esquec/,'esquece esqueceu lista compras'],[/telemovel|tecnolog/,'telemovel ecra partido tecnologia'],[/celebrar|data/,'aniversario celebrar festa jantar']];
 const syn=s=>{const n=N(s);return n+' '+SYN.filter(x=>x[0].test(n)).map(x=>x[1]).join(' ')};
 const shares=(a,b)=>{const B=new Set(content(syn(b)));return content(syn(a)).some(w=>B.has(w))};
 const has=(re,s)=>re.test(N(s));
 const EXS=['Inês, 19 anos','Mudou-se para Lisboa e ainda não conhece ninguém no curso.','TikTok à noite e o grupo de WhatsApp da turma.','Levar 80 caloiros à aula experimental gratuita até 30 de outubro.','Inscrições feitas pelo link na bio.','«Cheguei a Lisboa com duas malas e zero amigos.»','Reel de 20 segundos, três cenas, legendas grandes, música calma.','Inscreve-te na aula grátis: link na bio.'].map(x=>toks(x).join(' '));
 const copied=s=>{const t=toks(s).join(' ');return t.length>8&&EXS.some(e=>e===t||(t.length>20&&(e.includes(t)||t.includes(e))))};
 const clamp=n=>Math.max(1,Math.min(5,n));
 const grade=(p,max)=>{const r=p/max;return r>=.9?5:r>=.7?4:r>=.48?3:r>=.25?2:1};
 const res=(n,good,miss)=>({n:clamp(n),why:n>=5?good:(miss[0]||good),miss});

 const PLAT=/\b(tiktok|instagram|insta|reels?|stories|youtube|whatsapp|facebook|e-?mail|snapchat|twitch|discord|spotify|pinterest|linkedin|twitter|google|netflix|jogos?|discord)\b/;
 const WHEN=/\b(manha|noite|tarde|intervalos?|autocarro|metro|comboio|almoco|jantar|antes de dormir|na cama|todos os dias|fins? de semana|aulas?|trabalho|horas?)\b/;
 const DETAIL=/\d|\b(segundas?|tercas?|quartas?|quintas?|sextas?|sabados?|domingos?|horas?|exames?|aulas?|entrevista|casamento|festa|aniversario|biblioteca|fila|manha|noite|tarde|semana|mes|escola|faculdade|curso|trabalho|escritorio|casa|quarto|residencia|bairro|rua|cidade|lisboa|porto|coimbra|braga|faro|aveiro|viseu|setubal|autocarro|metro|comboio|turno|chefe|colegas?|amigos?|mae|pai|filhos?|namorad[oa]|familia)\b/;
 const EMO=/\b(cansad|preocupad|frustrad|triste|sozinh|vergonha|envergonhad|nervos|stress|ansios|medo|irritad|desesper|aliviad|alivio|feliz|contente|orgulh|chorou|chateado|zangad|perdid|desanimad|aborrecid|motivad|confiante|calma|tranquil)/;
 const PROMO=/\b(o melhor|a melhor|os melhores|as melhores|qualidade|precos? (baixos|incriveis|imbativeis)|nao perca|imperdivel|venha (ja|visitar)|visite-nos|promocao|descontos?|oferta)\b/;
 const ACTN=/\b(clientes?|vendas?|vender|trocar|encomendas?|inscri\w*|reservas?|marcacoes|marcar|pessoas|alunos|visitas?|trocas?|pedidos?|compras?|downloads?|registos?|membros|socios|novos|mesas|jantares|refeicoes|cortes|aulas?|bilhetes|subscri\w*|leads?)\b/;
 const AWARE=/\b(seguidores|visualizac\w*|views|alcance|notoriedade|conhecid\w*|conhecer|gostos|likes|partilhas|comunidade|impressoes)\b/;
 const VANITY=/\b(gostos|likes|visualizac\w*|views|seguidores|abert\w*|abrem|abre|alcance|impressoes|partilhas|comentarios|reacoes)\b/;
 const KACT=/\b(inscri\w*|vendas?|vendid\w*|reservas?|encomendas?|cupo\w*|codigos?|cliques?|marcacoes|trocas?|clientes?|pedidos?|compras?|downloads?|registos?|visitas a loja|entradas|mesas|membros|subscri\w*|leads?|conversoes|bilhetes|pessoas que (vieram|vem|foram|compraram|marcaram))\b/;
 const NUMW=/\d|\b(dez|vinte|trinta|quarenta|cinquenta|cem|cento|duzent\w*|trezent\w*|mil|dobro|duplicar|metade|triplicar)\b/;
 const DEAD=/\b(ate (ao |a |o )?(fim|final|dia|\d|natal|pascoa|verao|carnaval)|ate (janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|natal|pascoa|verao)|em \d+ (dias|semanas|meses)|nos proximos? \d*\s*(dias|semanas|meses|mes)|(este|neste|proximo|no proximo) (mes|trimestre|ano|verao)|(esta|nesta|proxima|na proxima) semana|por (semana|mes)|(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)|\d{1,2} de \w+|ate \d|primeiro mes|primeira semana|trimestre)\b/;

 /* 1 · persona */
 function persona(f){const nm=T(f.pnome),dor=T(f.pdor),on=T(f.ponde);
  if(!nm&&!dor)return res(1,'',['Falta a persona: nome, idade e o problema.']);
  if((dor&&!real(dor))||(nm&&!real(nm)&&!/\d/.test(nm)))return res(1,'',['O texto da persona não se percebe.']);
  if(copied(dor)||copied(nm)&&copied(on))return res(1,'',['A persona é igual ao exemplo.']);
  let p=0;const m=[];
  const hasName=/[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-zà-ÿ]{2,}/.test(nm)&&!/^(estudante|jovem|pessoa|senhor|senhora|mae|pai|casal|grupo|cliente|homem|mulher|rapaz|rapariga|trabalhador)/i.test(N(nm));
  hasName?p+=.5:m.push('A persona precisa de um nome próprio.');
  /\d/.test(nm)||/\banos\b/.test(N(nm))?p+=.5:m.push('Falta a idade da persona.');
  const w=nw(dor);
  if(w>=7){p+=1.2}else m.unshift(dor?'O problema da persona é curto demais: contem a situação.':'Falta o problema que a persona tem no dia a dia.');
  if(w>=7&&has(DETAIL,dor)&&w>=10)p+=.8;else if(w>=7)m.push('O problema é vago: falta um pormenor concreto (onde, quando, com quem).');
  if(dor&&(shares(dor,f.conflito)||shares(dor,f.heroi)))p+=.5;else if(dor)m.push('O problema não se liga ao conflito que vos saiu.');
  if(has(PLAT,on)){p+=.4;if(has(WHEN,on)||nw(on)>=6)p+=.6;else m.push('Digam também quando ou como usa essas redes.')}else m.push(on?'Em «onde passa tempo online» falta uma rede ou plataforma.':'Falta onde a persona passa tempo online.');
  return res(grade(p,4.5),'Percebe-se quem é, o problema concreto e onde a encontrar.',m)}

 /* 2 · objetivo e KPI */
 function objetivo(f){const o=T(f.obj),k=T(f.kpi);
  if(!o)return res(1,'',['Falta o objetivo.']);
  if(!real(o))return res(1,'',['O objetivo não se percebe.']);
  if(copied(o))return res(1,'',['O objetivo é igual ao exemplo.']);
  let p=0,cap=5;const m=[];
  if(nw(o)>=5)p+=.8;else m.push('O objetivo é curto demais.');
  if(has(NUMW,o))p+=1;else{cap=2;m.unshift('O objetivo não tem número: assim não se mede.')}
  if(has(DEAD,o))p+=1;else{cap=Math.min(cap,3);m.splice(cap===2?1:0,0,'O objetivo não tem prazo (até quando?).')}
  const isAct=has(ACTN,o),isAw=has(AWARE,o);
  if(isAct||isAw)p+=.5;else m.push('Digam o resultado que querem: clientes, reservas, inscrições…');
  if(!k){cap=Math.min(cap,3);m.push('Falta o KPI: o número que vão acompanhar.')}
  else if(!real(k)&&nw(k)>2){cap=Math.min(cap,2);m.push('O KPI não se percebe.')}
  else{p+=.4;const vain=has(VANITY,k)&&!has(KACT,k);
   if(isAct&&!isAw&&vain){cap=Math.min(cap,3);m.unshift('O KPI mede '+(has(/abert|abre/,k)?'aberturas':'gostos ou visualizações')+', mas o objetivo é '+(has(/client/,o)?'ter clientes':'uma ação')+': meçam essa ação.')}
   else if(has(KACT,k)||has(VANITY,k)||has(/\b(numero|quantos|quantas|percentagem|taxa|%|total)\b/,k))p+=.8;
   else m.push('O KPI tem de ser um número que se conta (ex.: reservas feitas pelo link).')}
  return res(Math.min(cap,grade(p,4.5)),'Objetivo com número e prazo, e um KPI que mede mesmo esse objetivo.',m)}

 /* 3 · história */
 const ROT=/\b(todas as (segundas|tercas|quartas|quintas|sextas)|todos os (sabados|domingos)|ia sempre|passou (o|a|os|as) \w+ a|ha (meses|semanas|anos)|costumava|durante (o|a|os|as) \w+|todos os dias|todas as (manhas|noites|tardes|semanas)|todas as \w+-feiras|sempre|costuma\w*|habitualmente|diariamente|cada dia|rotina|todos os \w+)\b/;
 const CONF=/\b(ate que|um dia|certo dia|de repente|so que|mas|problema|nao conseguiu|nao conseguia|nao tinha|ficou sem|esqueceu|perdeu|falhou|desligou|avariou|atrasou|chumbou|partiu|acabou|faltou|deixou de|ninguem)\b/;
 const ACAO=/\b(ligou|entrou em|abriu|correu|pediu|passou por|passou pela|passou na|passou no|tentou|procurou|por causa disso|por isso|entao|tentou|decidiu|procurou|andou|piorou|ainda por cima|cada vez|comecou a|resolveu|pediu|pesquisou|foi a|foi ao|foi para|voltou a|teve de|teve que|acabou por)\b/;
 const HELP=/\b(ajud\w*|deu|deram|ofereceu|ofereceram|trocou|trocaram|resolveu|resolveram|guardou|guardaram|entreg\w*|mostrou|mostraram|ensin\w*|preparou|prepararam|explic\w*|recebeu|receberam|reparou|reparam|arranj\w*|indic\w*|aconselh\w*|sugeriu|sugeriram|criou|criaram|fez|fizeram|levou|levaram|acolh\w*|atendeu|atenderam|ligou|ligaram)\b/;
 const CHG=/\b(conseguiu|ganhou|confiante|feliz|sorri\w*|tranquil\w*|uma semana depois|dias depois|meses depois|no fim|desde entao|agora|a partir d(ai|esse dia|ali)|passou a|ja nao|nunca mais|deixou de|em vez de|hoje|todas as semanas|todos os dias|voltou|finalmente|sem medo|sem stress|ja consegue|consegue)\b/;
 const CAUS=/\b(por causa disso|por isso|porque|entao|assim|e assim|graças|gracas|como resultado|o que fez)\b/;
 function historia(f){const t=WK.story(f),w=nw(t);
  if(!w)return res(1,'',['Falta a história.']);
  if(!real(t))return res(1,'',['O texto da história não se percebe.']);
  if(copied(t))return res(1,'',['A história é igual ao exemplo.']);
  const n=N(t),L=n.length,at=re=>{const m=re.exec(n);return m?m.index/L:-1};
  const name=(T(f.pnome).match(/[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-zà-ÿ]{2,}/)||[''])[0];
  const brandW=content(f.marca).slice(0,1).concat(['loja','nossa','nosso','marca','restaurante','pizzaria','ginasio','pastelaria','cabeleireiro','escola','supermercado','estudio','livraria','cafe']);
  const allB=brandW.concat(content(f.marca)),STAFF=/^(dono|dona|professor\w*|funcionari\w*|empregad\w*|treinador\w*|instrutor\w*|barbeir\w*|cabeleireir\w*|vendedor\w*|equipa|pastelei\w*|pizzaiol\w*|rececionist\w*|monitor\w*)$/;
  const ws_=toks(t),fi=fn=>{const i=ws_.findIndex(fn);return i<0?-1:i/ws_.length};
  const bpos=(()=>{const a=fi(x=>allB.includes(stem(x))||allB.includes(x)||STAFF.test(x));return a})(),bmain=fi(x=>brandW.includes(stem(x))||brandW.includes(x)),isB=x=>allB.includes(stem(x))||allB.includes(x)||STAFF.test(x),bl=(()=>{const k=ws_.findIndex((x,i)=>i/ws_.length>=.35&&isB(x));return k<0?-1:k/ws_.length})();
  let p=0,cap=5;const m=[];
  if((name&&n.includes(N(name)))||shares(t,f.heroi)||/\b(ele|ela)\b/.test(n))p+=.3;else m.push('A persona não aparece na história.');
  has(ROT,t)?p+=.5:m.push('Falta a rotina antes do problema («Todos os dias…»).');
  const c=at(CONF);if(c>=0&&c<.8)p+=.9;else{cap=Math.min(cap,2);m.unshift('Não há conflito: algo tem de correr mal ou mudar.')}
  has(ACAO,t)?p+=.5:m.push('Falta o que a persona faz e o que se complica («Por causa disso…»).');
  if(bpos<0){cap=Math.min(cap,3);m.push('A marca não aparece na história.')}
  else if(bl<0&&bmain>=0&&bmain<.25&&w>25){p+=.15;m.push('A marca aparece cedo demais: o herói é a persona, a marca entra para ajudar.')}
  else{p+=.3;if(has(HELP,t.slice(Math.floor(t.length*Math.max(0,(bl>=0?bl:bpos)-.1)))))p+=.35;else{cap=Math.min(cap,w>=70&&has(EMO,t)&&has(CAUS,t)?4:3);m.unshift('Digam o que a marca fez para ajudar, não só que a persona lá foi.')}}
  const tail=n.slice(Math.floor(L*.6));
  if(CHG.test(tail))p+=.5;else{cap=Math.min(cap,4);m.push('Falta o fim: como ficou a vida da persona depois.')}
  if(has(EMO,t))p+=.35;else m.push('Mostrem o que a persona sente.');
  if((/\d/.test(t)||(t.match(/\b[A-ZÁÉÍÓÚ][a-zà-ÿ]+/g)||[]).length>=3))p+=.25;
  if(has(CAUS,t))p+=.25;
  if(has(PROMO,t)){cap=Math.min(cap,3);m.unshift('Parece um anúncio («o melhor», «qualidade»…), não uma história.')}
  {const core=toks(n.replace(/era uma vez|todos os dias|ate que um dia|por causa disso|ate que finalmente|e desde entao/g,' ')).filter(x=>!SW.has(x)&&x.length>2);if(core.length<10)return res(1,'',['Só tem as etapas: falta a história.'])}
  const link=shares(t,f.conflito)||shares(t,f.pdor)||shares(t,f.heroi);const per=(name&&n.includes(N(name)))||shares(t,f.heroi);
  if(!per&&bpos<0){cap=Math.min(cap,2);m.unshift('A história não fala da persona nem da marca.')}else if(!link){cap=Math.min(cap,3);m.unshift('A história não se liga ao conflito nem à persona que criaram.')}
  if(w<15){cap=1;m.unshift('A história é curta demais.')}else if(w<25){cap=Math.min(cap,2);m.unshift('A história é curta demais.')}else if(w<45){cap=Math.min(cap,3);m.unshift('A história é curta: desenvolvam o conflito e o fim.')}else if(w<60)cap=Math.min(cap,4);
  const sents=t.split(/[.!?…\n]+/).filter(x=>nw(x)>=3).length;if(sents<3)cap=Math.min(cap,3);
  return res(Math.min(cap,grade(p,4.6)),'Tem rotina, conflito, viragem, a marca a ajudar e uma mudança no fim.',m)}

 /* 4 · gancho */
 const GENQ=/^(nao sabes|ja pensaste|sabias que|estas cansad|queres|procuras|precisas|tens fome|gostas|alguma vez|tambem tens|a tua|o teu|sentes|estas farto)/;
 const CURI=/\?|…|\.\.\.|\b(nao conseguia|nao consegui|morreu|desmaiei|desligou|perdi|esqueci|cai|falhei|nenhum|nenhuma|zero|nada|outra vez|quase|porque|segredo|ninguem|nunca|erro|e se|ultim|primeira vez|descobri|ninguem te|o dia em que|ficou sem|sem querer|confesso|ja nao)\b/;
 function gancho(f){const g=T(f.gancho).replace(/^[«"“'‘]+|[»"”'’]+$/g,''),w=nw(g);
  if(!w)return res(1,'',['Falta o gancho.']);
  if(!real(g))return res(1,'',['O gancho não se percebe.']);
  if(copied(g))return res(1,'',['O gancho é igual ao exemplo.']);
  let p=0,cap=5;const m=[];
  if(w<=15)p+=.7;else{cap=Math.min(cap,3);m.unshift('O gancho é longo: até 15 palavras.')}
  const conc=/\d|«|"/.test(g)||/\b(eu|me|mim|nos|cheguei|fiquei|perdi|comi|passei|tinha)\b/.test(N(g))||(g.match(/\b[A-ZÁÉÍÓÚ][a-zà-ÿ]+/g)||[]).length>=2||has(DETAIL,g);
  conc?p+=1:m.push('O gancho é genérico: ponham um pormenor concreto (um número, um nome, um momento).');
  has(CURI,g)||(conc&&/\b\w{3,}ei\b/.test(N(g)))?p+=1:m.push('O gancho não cria curiosidade: deixem uma pergunta no ar.');
  if(shares(g,WK.story(f)+' '+T(f.pdor)+' '+T(f.conflito)))p+=.8;else m.push('O gancho não se liga à história.');
  if(GENQ.test(N(g))&&!/\d/.test(g)&&!/\b(eu|me|mim)\b/.test(N(g))){cap=Math.min(cap,2);m.unshift('É uma pergunta genérica: podia ser de qualquer marca.')}
  if(has(PROMO,g)){cap=Math.min(cap,2);m.unshift('Parece um slogan de anúncio, não um gancho.')}
  return res(Math.min(cap,grade(p,3.5)),'Curto, concreto e deixa vontade de ver o resto.',m)}

 /* 5 · canal e peça */
 const FMT=[[/tiktok|reel|shorts|video|youtube/,/\b(segundos|\d+ ?s\b|minutos?|cenas?|planos?)\b/,/\b(video|segundos|\d+ ?s\b|minutos?|cenas?|planos?|legendas?|musica|som|camara|filma\w*|grava\w*|voz|narra\w*|corte|transic\w*)\b/,'vídeo: a duração e as cenas'],
  [/stories/,/\b(\d+|duas|tres|quatro|cinco|seis) (stor(y|ies)|ecras|slides)\b|sticker|sondagem|swipe/,/\b(stor(y|ies)|ecras?|slides?|sondagem|sticker|swipe|sequencia|fotos?|video|link|quiz|pergunta|caixa)\b/,'stories: quantas são e que stickers levam'],
  [/post|anuncio|facebook/,/\b(imagem|foto|carrossel|video)\b/,/\b(imagem|imagens|foto|fotos|carrossel|texto|legenda|post|slides?|design|titulo|frase)\b/,'post: a imagem ou o carrossel'],
  [/e-?mail/,/\bassunto\b/,/\b(assunto|imagem|bota\w*|texto|link|newsletter|titulo|foto|cupao|codigo)\b/,'email: o assunto'],
  [/whatsapp/,/\b(mensagem|audio|status|estado)\b/,/\b(mensagem|audio|imagem|foto|link|grupo|lista|video|texto|status|estado)\b/,'WhatsApp: a mensagem']];
 const SEEN=/\b(mostra\w*|aparece\w*|ve-se|vemos|cenas?|fotos?|imagem|imagens|planos?|primeiro|depois|no fim|comeca|acaba|termina|close|legenda\w*|texto)\b/;
 const CTAV=/\b(inscreve|inscrevam|inscrev\w*|reserva\w*|encomenda\w*|compra\w*|marca\w*|clica\w*|carrega\w*|usa\w* o codigo|codigo|vem|venham|passa\w*|responde\w*|liga\w*|descarrega\w*|segue\w*|envia\w*|manda\w*|experimenta\w*|aparece\w*|pede\w*|troca\w*|visita\w*|partilha\w*|guarda\w*)\b/;
 const CTAW=/\b(link|bio|botao|codigo|loja|site|app|morada|whatsapp|mensagem|dm|direct|telefone|numero|rua|sticker|swipe|balcao|formulario|online|perfil)\b/;
 const URG=/\b(ate|hoje|amanha|esta semana|este mes|so ate|ultim\w*|agora|ja|primeir\w* \d+|vagas|limitad\w*|fim de semana|sexta|sabado|domingo)\b/;
 function peca(f){const pc=T(f.peca),ct=T(f.cta),ch=N(f.canal);
  if(!pc&&!ct)return res(1,'',['Falta descrever a peça e o pedido final.']);
  if(copied(pc))return res(1,'',['A peça é igual ao exemplo.']);
  if((pc&&!real(pc))||(ct&&!real(ct)))return res(1,'',['O texto da peça não se percebe.']);
  let p=0,cap=5;const m=[];const F=FMT.find(x=>x[0].test(ch));
  if(nw(pc)>=10)p+=.6;else{cap=Math.min(cap,2);m.unshift(pc?'A peça está pouco descrita.':'Falta descrever a peça.')}
  if(!F||has(F[2],pc))p+=.7;else{cap=Math.min(cap,3);m.unshift('A peça não segue o formato do canal.')}
  if(F&&!has(F[1],pc)){cap=Math.min(cap,3);m.unshift('Falta o essencial do canal ('+F[3]+').')}
  if(/\d|\b(uma|duas|tres|quatro|cinco|seis)\s+(cenas|stories|fotos|imagens|slides|partes|planos|mensagens)\b/.test(N(pc))||(F&&/mail|whatsapp|post|anuncio|facebook/.test(ch)&&has(F[1],pc)))p+=.6;else m.push('Digam quantos (segundos, cenas, stories, imagens).');
  if(has(SEEN,pc)&&nw(pc)>=10)p+=.6;else m.push('Descrevam o que se vê, do início ao fim.');
  if(shares(pc,WK.story(f)+' '+T(f.pnome)+' '+T(f.conflito)))p+=.4;else m.push('A peça não mostra a história nem a persona.');
  if(!ct){cap=Math.min(cap,3);m.push('Falta o pedido final (o que querem que as pessoas façam).')}
  else{p+=.2;if(has(CTAV,ct))p+=.4;else m.push('O pedido final tem de ser uma ação: reserva, inscreve-te, usa o código…');
   if(!has(CTAV,ct))cap=Math.min(cap,3);
   if(has(CTAW,ct))p+=.6;else{cap=Math.min(cap,3);m.push('O pedido final não diz onde ou como (link, botão, código, loja…).')}
   if(has(URG,ct))p+=.3}
  if(has(PROMO,pc+' '+ct))m.push('Evitem frases de anúncio («o melhor», «qualidade»…).');
  return res(Math.min(cap,grade(p,4.4)),'A peça respeita o canal, está bem descrita e acaba com um pedido claro.',m)}

 WK.auto=f=>{f=f||{};const fl=WK.filled(f);if(!fl)return [1,1,1,1,1].map(()=>({n:1,why:'Não enviaram o trabalho.',miss:[]}));
  return [persona(f),objetivo(f),historia(f),gancho(f),peca(f)]};
 WK.real=real;
})();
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
