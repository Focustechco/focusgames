const discoveryGames=[
 ['Linha do Tempo','História','Organize quatro acontecimentos do mais antigo ao mais recente.','#ffbf75'],
 ['Arquivo de Pistas','História','Investigue registros e descubra o que cada fonte permite concluir.','#8cdec7'],
 ['Laboratório de Argumentos','Filosofia','Examine ideias, encontre contraexemplos e teste conclusões.','#c49aff'],
 ['Ideia em Teste','Empreendedorismo','Escolha como testar uma ideia antes de investir nela.','#81dde9'],
 ['Bancada de Custos','Empreendedorismo','Monte um kit que cumpra o pedido e caiba no orçamento.','#ffc478'],
 ['Feira de Bairro','Empreendedorismo','Planeje o estoque e o preço de uma barraca em três dias de feira.','#faa3bc']
];
const timelines=[
 ['Brasil no século XIX',[['Chegada da corte portuguesa ao Brasil',1808],['Independência do Brasil',1822],['Abolição legal da escravidão no Brasil',1888],['Proclamação da República',1889]]],
 ['Viagens espaciais',[['Lançamento do Sputnik 1',1957],['Voo de Yuri Gagarin',1961],['Primeiro pouso tripulado na Lua',1969],['Lançamento do telescópio Hubble',1990]]],
 ['História do Brasil',[['Inconfidência Mineira',1789],['Primeira Constituição brasileira',1824],['Início do governo de Juscelino Kubitschek',1956],['Inauguração de Brasília',1960]]],
 ['Mudanças políticas',[['Independência dos Estados Unidos',1776],['Tomada da Bastilha',1789],['Independência do Haiti',1804],['Independência do Brasil',1822]]],
 ['Esportes no tempo',[['Primeiros Jogos Olímpicos modernos em Atenas',1896],['Primeira Copa do Mundo masculina de futebol',1930],['Primeiro título mundial da seleção brasileira masculina',1958],['Jogos Olímpicos do Rio',2016]]],
 ['Século XX',[['Início da Primeira Guerra Mundial',1914],['Fundação da ONU',1945],['Queda do Muro de Berlim',1989],['Fim da União Soviética',1991]]]
];
// Each case includes a source, question, supported answer, alternatives and explanation.
const discoveryCases={
 1:[
 ['Caderno de porto · registro fictício','Em maio chegaram 12 caixas de tecido. Em junho, 18. O que o livro documenta?','A entrada de mais caixas em junho','O preço de venda do tecido','A riqueza de todos os moradores','O registro conta caixas recebidas. Para estudar preços, seria preciso outra fonte.'],
 ['Carta de viagem · trecho fictício','“Achei as ruas barulhentas.” Que tipo de informação a frase oferece?','A impressão de quem escreveu','A opinião de todos os habitantes','Uma medição do volume do som','Uma carta guarda o ponto de vista de uma pessoa em uma situação específica.'],
 ['Fotografia da praça','Duas fotos mostram a mesma esquina em décadas diferentes. Qual detalhe ajuda a comparar as mudanças?','Identificar o mesmo edifício nas duas imagens','Comparar só o tamanho do papel','Supor que todos os prédios são da mesma época','Um ponto de referência comum ajuda a observar o que mudou ao redor.'],
 ['Oficina de arqueologia','Uma escavação encontra um pote com marcas de fuligem. Qual hipótese vale investigar primeiro?','O pote pode ter sido aquecido','Sabemos o nome de quem o fez','Todos os moradores tinham o mesmo pote','A fuligem sugere contato com fogo. Outros vestígios ajudam a testar a hipótese.'],
 ['História oral','Dois moradores lembram a antiga feira de maneiras diferentes. Como prosseguir?','Comparar os relatos com fotos e outros testemunhos','Descartar os dois depoimentos','Escolher só o relato mais longo','Memórias revelam experiências distintas. Comparar fontes ajuda a interpretar as diferenças.'],
 ['Jornal de época','Uma propaganda promete que um produto é o melhor da cidade. O que a peça demonstra diretamente?','Como o vendedor tentou convencer o leitor','Que o produto venceu um teste independente','Que todos os leitores o compraram','O anúncio é evidência da estratégia de venda. A qualidade exige investigação própria.']],
 2:[
 ['Contraexemplo','Lia diz que todo animal que voa é uma ave. Qual exemplo basta para derrubar essa afirmação?','Um morcego que voa','Uma águia que voa','Um pinguim que nada','Um morcego voa e é mamífero. Um único caso assim refuta a afirmação universal.'],
 ['Razões e conclusões','“A praça tem sombra e bancos. Por isso, é um bom lugar para ler.” Qual é a conclusão?','A praça é um bom lugar para ler','Há bancos na praça','Há sombra na praça','A conclusão é a ideia sustentada pelas razões apresentadas.'],
 ['Diálogo socrático','Dois amigos discordam sobre coragem. Qual pergunta ajuda a examinar o conceito?','Toda ação arriscada é corajosa? Por quê?','Qual dos dois fala mais alto?','Quem ganhou a última discussão?','Testar a definição com exemplos permite refiná-la em diálogo.'],
 ['Justiça','Duas crianças têm alturas diferentes e querem ver o palco. Qual pergunta investiga um critério de justiça?','Devemos oferecer apoios iguais ou garantir que ambas vejam?','Qual a cor do palco?','Quantas letras há em palco?','A questão compara igualdade na distribuição e igualdade de acesso. Há razões a discutir para cada critério.'],
 ['Lógica','Todos os itens da caixa azul são recicláveis. O cartão veio dessa caixa. O que se segue?','O cartão é reciclável','Todo reciclável veio da caixa azul','Só existem cartões na caixa azul','A regra vale para cada item da caixa. A conclusão aplica a regra ao cartão.'],
 ['Evidência','Uma colega diz que a biblioteca sempre fecha cedo porque ontem fechou às quatro. O que ajudaria a avaliar a ideia?','Conferir os horários de vários dias','Repetir a frase muitas vezes','Contar quantas pessoas gostam de ler','Uma observação isolada é insuficiente para sustentar uma afirmação sobre todos os dias.']],
 3:[
 ['Descoberta de clientes','Você pensa em vender lanche depois do treino. Qual pergunta investiga uma necessidade real?','O que você comeu depois dos três últimos treinos?','Você adoraria comprar meu lanche, certo?','Qual deve ser a cor da minha marca?','Perguntas sobre comportamentos recentes revelam hábitos e dificuldades concretas.'],
 ['Primeiro teste','A turma quer abrir um clube de troca de livros. Qual teste exige menos recursos e mede participação?','Organizar uma troca piloto e contar participantes','Alugar um salão por um ano','Imprimir mil cartazes antes de conversar com leitores','Uma edição pequena permite observar adesão antes de assumir custos maiores.'],
 ['Proposta de valor','Moradores perdem tempo esperando entregas. Qual proposta responde diretamente ao problema?','Permitir agendar uma janela de entrega','Mudar a fonte do recibo','Aumentar a quantidade de embalagens','Uma janela previsível reduz a espera que os clientes relataram.'],
 ['Teste de canal','Você quer comparar dois cartazes. Como descobrir qual atrai mais pedidos?','Usar códigos diferentes e manter oferta e período iguais','Mudar preço, cartaz e público ao mesmo tempo','Contar apenas quantas cópias foram impressas','Os códigos identificam a origem dos pedidos e as condições semelhantes favorecem a comparação.'],
 ['Receita e resultado','Uma barraca vendeu 10 kits por 8 fichas cada e gastou 50 fichas no total. Quanto sobrou?','30 fichas','80 fichas','50 fichas','A receita foi 80. Depois dos 50 de custos, sobraram 30 fichas.'],
 ['Aprender com o cliente','Cinco pessoas abandonaram seu formulário no mesmo campo. Qual é o próximo teste mais informativo?','Observar uma pessoa preenchendo esse campo','Adicionar mais cinco campos','Aumentar o preço do produto','Observar o uso ajuda a descobrir a dificuldade antes de escolher uma mudança.']]
};
const kitOrders=[
 ['Kit de leitura',12,[['Livro usado',6],['Marcador',2],['Luz de leitura',4],['Estojo',7],['Capa',5]],'Livro usado'],
 ['Horta na varanda',15,[['Sementes',3],['Vaso',7],['Terra',5],['Pá',9],['Etiqueta',1]],'Sementes'],
 ['Oficina de desenho',14,[['Bloco',5],['Lápis',3],['Giz',6],['Bolsa',10],['Régua',2]],'Bloco'],
 ['Kit de feira',16,[['Sacola',4],['Pote',5],['Garrafa',7],['Caneca',9],['Fita',2]],'Sacola'],
 ['Café de boas-vindas',13,[['Café',6],['Copo',3],['Biscoito',4],['Suco',8],['Guardanapo',1]],'Café'],
 ['Jardim de papel',11,[['Papel',4],['Cola',2],['Canetas',5],['Moldura',8],['Fita',3]],'Papel']
];
function discoveryShelf(start,end){
 return '<div class="atlasShelf">'+discoveryGames.slice(start,end).map(([name,topic,help,color],k)=>'<button class="atlasCard" style="--tint:'+color+'" onclick="openDiscovery('+(start+k)+')"><img src="discover/art'+(start+k)+'.png" alt=""><span><small>'+topic.toUpperCase()+'</small><strong>'+name+'</strong><span>'+help+'</span></span></button>').join('')+'</div>';
}
function openDiscovery(mode,trail){
 const dlg=document.getElementById('atlasDialog'),area=dlg.querySelector('.atlasBody'),[name,topic,help,color]=discoveryGames[mode];
 const market=mode===5,rounds=trail?.indices?.length??(market?3:4);
 let step=0,points=0,deck=[],cash=60;
 dlg.querySelector('h2').textContent=name;dlg.querySelector('small').textContent=topic;dlg.style.setProperty('--tint',color);dlg.showModal();
 const art='<img class="atlasSky" src="discover/art'+mode+'.png" alt="">';
 function button(label,fn,cls=''){const b=document.createElement('button');b.type='button';b.textContent=label;b.className=cls;b.onclick=fn;return b}
 function start(){step=points=0;cash=60;const bank=mode===0?timelines:mode===4?kitOrders:market?[8,12,16]:discoveryCases[mode];deck=atlasShuffle(trail?.indices?trail.indices.map(i=>bank[i]):bank).slice(0,rounds);round()}
 function startScreen(){area.innerHTML=art+'<p>'+help+'</p><p>'+rounds+(market?' dias de feira. Comece com 60 fichas.':' rodadas por partida. Cada acerto vale 100 pontos.')+'</p>';area.append(button('Começar',start,'primary'))}
 function finish(){
  const score=market?cash:points;if(trail){trail.onComplete()}else recordGame('discover-'+mode,score);area.innerHTML=art+'<h3>Partida concluída</h3><p>'+(market?'Saldo final de <strong>'+cash+' fichas</strong>. Você começou com 60.':'Você marcou <strong>'+points+' de '+rounds*100+' pontos</strong>.')+'</p>';area.append(button('Jogar novamente',start,'primary'))
 }
 function round(){
  area.innerHTML='<div class="atlasHud"><span>'+(market?'Dia ':'Rodada ')+(step+1)+' de '+rounds+'</span><progress max="'+rounds+'" value="'+step+'"></progress><b>'+(market?cash+' fichas':points+' pts')+'</b></div><div class="discPrompt"></div><div class="discPlay"></div><div class="atlasFeedback" aria-live="polite"></div>';
  const prompt=area.querySelector('.discPrompt'),play=area.querySelector('.discPlay'),feedback=area.querySelector('.atlasFeedback');
  const entry=deck[step];let locked=false;
  function explain(success,text){if(locked)return;locked=true;if(!market&&success)points+=100;jingle(success);play.querySelectorAll('button,input,select').forEach(b=>b.disabled=true);area.querySelector('progress').value=step+1;area.querySelector('.atlasHud b').textContent=market?cash+' fichas':points+' pts';feedback.innerHTML='<p><b>'+(market?'Fechamento do dia':success?'Acertou!':'Vamos conferir')+'</b> '+text+'</p>';const next=button(step===rounds-1?'Ver resultado':'Continuar',()=>++step===rounds?finish():round(),'primary');feedback.append(next);next.focus()}
  function brief(tag,q){prompt.innerHTML='<small>'+tag+'</small><h3 tabindex="-1">'+q+'</h3>';prompt.querySelector('h3').focus()}
  if(discoveryCases[mode]){
   const [tag,q,answer,b,c,note]=entry;brief(tag,q);play.className='discPlay atlasOptions';atlasShuffle([answer,b,c]).forEach(v=>{const opt=button(v,()=>{opt.classList.add(v===answer?'atlasCorrect':'atlasMiss');for(const el of play.children)if(el.textContent===answer)el.classList.add('atlasCorrect');explain(v===answer,note)});play.append(opt)});return
  }
  if(mode===0){
   const [title,events]=entry,order=[],mixed=atlasShuffle(events);if(mixed.every((v,i)=>v===events[i]))mixed.reverse();brief(title,'Qual aconteceu primeiro? Monte a sequência até o mais recente.');
   function draw(){play.replaceChildren();const list=document.createElement('ol');list.className='discOrder';for(let i=0;i<4;i++){const li=document.createElement('li');li.textContent=order[i]?.[0]||'—';list.append(li)}play.append(list);
    mixed.filter(e=>!order.includes(e)).forEach(e=>play.append(button(e[0],()=>{order.push(e);draw()})));
    const undo=button('Desfazer',()=>{order.pop();draw()});undo.disabled=!order.length;const send=button('Conferir sequência',()=>explain(order.every((e,i)=>e===events[i]),events.map(([label,year])=>year+' · '+label).join(' → ')),'primary');send.disabled=order.length!==4;play.append(undo,send)
   }draw();return
  }
  if(mode===4){
   const [title,budget,items,required]=entry,choices=new Set(),display=atlasShuffle(items);brief(title,'Monte um kit com exatamente três itens por '+budget+' fichas. Inclua '+required.toLowerCase()+'.');
   const meter=document.createElement('p');meter.setAttribute('role','status');play.append(meter);
   function total(){return [...choices].reduce((sum,item)=>sum+item[1],0)}
   const confirm=button('Entregar kit',()=>{const ok=total()===budget&&[...choices].some(item=>item[0]===required);explain(ok,ok?'Seu kit atende ao pedido e utiliza o orçamento exato.':'Uma solução é '+items.slice(0,3).map(i=>i[0]+' ('+i[1]+')').join(' + ')+'.')},'primary');
   function update(){meter.textContent=choices.size+'/3 itens · '+total()+'/'+budget+' fichas';confirm.disabled=choices.size!==3}
   for(const item of display){const b=button(item[0]+' · '+item[1],()=>{if(choices.has(item))choices.delete(item);else if(choices.size<3)choices.add(item);b.setAttribute('aria-pressed',choices.has(item));update()});b.setAttribute('aria-pressed','false');play.append(b)}play.append(confirm);update();return
  }
  brief(['Praça do bairro','Feira da estação','Festival da cidade'][step],'Quantos sucos preparar e quanto cobrar?');
  play.innerHTML='<p>Há '+entry+' clientes. Cada suco custa 2 fichas para preparar. A 3 fichas, todos compram. A 4, compram até '+Math.ceil(entry*.75)+'. A 5, compram até '+Math.ceil(entry*.5)+'. Sobras perdem a validade.</p><label>Preço por suco <select><option>3</option><option>4</option><option>5</option></select></label><label>Quantidade <input type="range" min="0" max="'+Math.min(Math.floor(cash/2),20)+'" value="0"></label><p class="discForecast" aria-live="polite"></p>';
  const price=play.querySelector('select'),qty=play.querySelector('input'),forecast=play.querySelector('.discForecast');function update(){forecast.textContent=qty.value+' sucos · custo de produção '+qty.value*2+' fichas'}qty.oninput=update;update();
  play.append(button('Abrir a barraca',()=>{const p=Number(price.value),n=Number(qty.value),sales=Math.min(n,Math.ceil(entry*(p===3?1:p===4?.75:.5))),profit=sales*p-n*2;cash+=profit;explain(profit>0,'Vendas: '+sales+' sucos por '+p+' fichas. Receita de '+sales*p+', custo de '+n*2+' e saldo do dia de '+profit+'. Sobraram '+(n-sales)+' sucos.')},'primary'));
 }startScreen()
}
