// References: IBGE political map and Grandes Regiões; UNESCO World Heritage List;
// NOAA Ocean Service; NASA Earth Observatory; USGS Water Science School;
// United Nations (UN Structure), ICJ, African Union and the European Union.
const worldTopics = (() => {
 const questions=[];
 function add(cat,iso,prompt,right,wrong,fact,hint){
  questions.push({cat,iso,prompt,right,wrong,fact,hint});
 }
 // IBGE: https://www.ibge.gov.br/cidades-e-estados.html
 const states=[
 ['Acre','Rio Branco','Norte','AC'],['Alagoas','Maceió','Nordeste','AL'],
 ['Amapá','Macapá','Norte','AP'],['Amazonas','Manaus','Norte','AM'],
 ['Bahia','Salvador','Nordeste','BA'],['Ceará','Fortaleza','Nordeste','CE'],
 ['Distrito Federal','Brasília','Centro-Oeste','DF'],['Espírito Santo','Vitória','Sudeste','ES'],
 ['Goiás','Goiânia','Centro-Oeste','GO'],['Maranhão','São Luís','Nordeste','MA'],
 ['Mato Grosso','Cuiabá','Centro-Oeste','MT'],['Mato Grosso do Sul','Campo Grande','Centro-Oeste','MS'],
 ['Minas Gerais','Belo Horizonte','Sudeste','MG'],['Pará','Belém','Norte','PA'],
 ['Paraíba','João Pessoa','Nordeste','PB'],['Paraná','Curitiba','Sul','PR'],
 ['Pernambuco','Recife','Nordeste','PE'],['Piauí','Teresina','Nordeste','PI'],
 ['Rio de Janeiro','Rio de Janeiro','Sudeste','RJ'],['Rio Grande do Norte','Natal','Nordeste','RN'],
 ['Rio Grande do Sul','Porto Alegre','Sul','RS'],['Rondônia','Porto Velho','Norte','RO'],
 ['Roraima','Boa Vista','Norte','RR'],['Santa Catarina','Florianópolis','Sul','SC'],
 ['São Paulo','São Paulo','Sudeste','SP'],['Sergipe','Aracaju','Nordeste','SE'],
 ['Tocantins','Palmas','Norte','TO']
 ];
 states.forEach(([state,capital,region,uf],i)=>{
  const decoys=[1,8,15].map(offset=>states[(i+offset)%states.length][1]);
  const prompt=uf==='DF'?'Qual cidade no Distrito Federal é a capital do Brasil?':'O destino é '+state+' ('+uf+'). Qual cidade é a capital estadual?';
  const fact=uf==='DF'?'O Distrito Federal fica no Centro-Oeste e abriga a capital do país desde 1960.':state+' integra a região '+region+' e usa a sigla '+uf+' no mapa político brasileiro.';
  add(5,'BR',prompt,capital,decoys,fact,'Procure a cidade da região '+region+' cujo nome começa com “'+capital.slice(0,2)+'”.');
 });
 function group(cat,rows){for(const row of rows)add(cat,...row)}
 group(9,[
 ['PE','Qual sítio inca fica nas montanhas acima do vale do rio Urubamba?','Machu Picchu',['Petra','Angkor','Taj Mahal'],'Terraços e construções de pedra ocupam uma crista montanhosa dos Andes peruanos.','O destino fica na região peruana de Cusco.'],
 ['JO','Na Jordânia, qual antiga cidade nabateia tem fachadas esculpidas na rocha?','Petra',['Cartago','Pompeia','Atenas'],'Petra foi um centro de caravanas que ligavam diferentes rotas comerciais.','Seu nome tem cinco letras e começa com P.'],
 ['KH','Qual conjunto de templos inclui Angkor Wat, no Camboja?','Angkor',['Borobudur','Machu Picchu','Gizé'],'O conjunto reúne vestígios de capitais do Império Khmer, perto de Siem Reap.','O nome do conjunto também aparece no nome do templo.'],
 ['IN','Que mausoléu de mármore branco fica em Agra, junto ao rio Yamuna?','Taj Mahal',['Hawa Mahal','Coliseu','Alhambra'],'Agra fica no norte da Índia, no estado de Uttar Pradesh.','O nome começa com Taj.'],
 ['EG','Em qual país um visitante encontra a Grande Esfinge e as pirâmides de Gizé?','Egito',['Jordânia','Grécia','Marrocos'],'Gizé fica na margem ocidental do Nilo, junto à região metropolitana do Cairo.','A capital desse país é o Cairo.'],
 ['AU','Qual cidade australiana tem uma casa de ópera com coberturas brancas em forma de conchas?','Sydney',['Perth','Melbourne','Camberra'],'A Ópera de Sydney ocupa Bennelong Point, às margens da baía.','É a capital do estado de Nova Gales do Sul.']
 ]);
 group(10,[
 ['CL','De Valparaíso, no Chile, um navio parte para oeste. Em que oceano ele navega?','Pacífico',['Atlântico','Índico','Ártico'],'O Pacífico se estende da costa americana até a Ásia e a Oceania.','É a maior bacia oceânica do planeta.'],
 ['PT','Qual oceano banha a costa oeste de Portugal continental?','Atlântico',['Índico','Pacífico','Ártico'],'Os arquipélagos portugueses dos Açores e da Madeira também ficam no Atlântico.','É o oceano entre Portugal e o Brasil.'],
 ['LK','Qual oceano circunda a ilha do Sri Lanka?','Índico',['Pacífico','Atlântico','Ártico'],'A ilha fica ao sul da Índia e próxima ao golfo de Bengala.','O nome do oceano lembra o país vizinho ao norte.'],
 ['EG','Um navio atravessa Suez do Mediterrâneo para o sul. Em qual mar ele entra pelo golfo de Suez?','Mar Vermelho',['Mar Negro','Mar Báltico','Mar do Norte'],'O canal liga o Mediterrâneo ao Mar Vermelho pelo território egípcio.','O nome do mar contém uma cor.'],
 ['TR','Que mar banha a costa norte da Turquia e recebe as águas do Danúbio?','Mar Negro',['Mar Cáspio','Mar Vermelho','Mar de Aral'],'Do Mar Negro, a rota marítima pelo Bósforo segue para o Mar de Mármara.','Rússia, Romênia e Bulgária também têm litoral nesse mar.'],
 ['MX','Qual mar banha Cancún, na costa leste da península de Yucatán?','Mar do Caribe',['Mar Mediterrâneo','Mar Báltico','Mar Arábico'],'O Caribe integra a bacia do Atlântico e se comunica com o golfo do México pelo canal de Yucatán.','É o mesmo mar que banha a Jamaica.']
 ]);
 group(11,[
 ['EG','Que rio atravessa o Cairo e forma um delta antes de chegar ao Mediterrâneo?','Nilo',['Níger','Congo','Zambeze'],'O delta do Nilo fica no norte do Egito e apresenta vários canais.','O rio segue para o norte pelo território egípcio.'],
 ['RO','Que rio europeu alcança o Mar Negro em um delta compartilhado por Romênia e Ucrânia?','Danúbio',['Reno','Tâmisa','Sena'],'Antes de chegar ao delta, o Danúbio passa por cidades como Viena e Budapeste.','Seu nome em português começa com D.'],
 ['BO','Qual lago de altitude é compartilhado pelo Peru e pela Bolívia?','Titicaca',['Baikal','Vitória','Ontário'],'O Titicaca fica a mais de 3.800 metros de altitude no Altiplano andino.','Está nos Andes, próximo a Puno.'],
 ['RU','Qual lago siberiano é conhecido como o mais profundo do mundo?','Baikal',['Superior','Titicaca','Chade'],'O Baikal é um lago de água doce e abriga muitas espécies endêmicas.','Fica na Rússia, ao norte da Mongólia.'],
 ['UG','Qual lago africano tem margens em Uganda, Tanzânia e Quênia?','Vitória',['Malawi','Tanganica','Chade'],'Águas do lago saem perto de Jinja, em Uganda, no sistema do Nilo Branco.','Seu nome também é o de uma capital estadual brasileira.'],
 ['CN','Qual rio chinês atravessa a barragem de Três Gargantas?','Yangtzé',['Mekong','Ganges','Indo'],'O Yangtzé corre até o litoral oriental da China, perto de Xangai.','Também é conhecido como Chang Jiang.']
 ]);
 group(12,[
 ['NP','A qual cadeia montanhosa pertence o Everest, na fronteira entre Nepal e China?','Himalaia',['Andes','Alpes','Atlas'],'O Himalaia está associado à colisão entre as placas Indiana e Eurasiática.','A cordilheira atravessa o sul da Ásia.'],
 ['CL','Que deserto muito árido ocupa parte do norte chileno?','Atacama',['Gobi','Namibe','Kalahari'],'O Atacama fica entre o Pacífico e a região andina do Chile.','Seu nome começa com A.'],
 ['NA','Que deserto costeiro tem dunas e recebe nevoeiro vindo do Atlântico na Namíbia?','Namibe',['Saara','Gobi','Mojave'],'O nevoeiro fornece umidade que vários organismos do deserto aproveitam.','Seu nome lembra o nome do país.'],
 ['PE','Qual cordilheira atravessa o Peru e acompanha o oeste da América do Sul?','Andes',['Atlas','Alpes','Urais'],'Os Andes estendem-se por diversos países sul-americanos, entre eles Peru, Equador e Chile.','É a mesma cordilheira onde fica o Aconcágua.'],
 ['CH','Em que cadeia montanhosa estão o Matterhorn e muitos picos suíços?','Alpes',['Andes','Cárpatos','Himalaia'],'O Matterhorn fica na fronteira entre a Suíça e a Itália.','Essa cadeia também atravessa partes da França e da Áustria.'],
 ['JP','Qual vulcão de forma cônica é um marco da ilha japonesa de Honshu?','Monte Fuji',['Kilimanjaro','Monte Etna','Popocatépetl'],'O Fuji é a montanha mais alta do Japão e aparece em obras tradicionais japonesas.','Também é chamado de Fujisan.']
 ]);
 group(15,[
 ['PA','Que infraestrutura do Panamá reduz a distância marítima entre o Atlântico e o Pacífico?','Canal do Panamá',['Canal de Suez','Túnel da Mancha','Estreito de Ormuz'],'O canal atravessa um istmo da América Central e usa eclusas para elevar e baixar navios.','É uma passagem artificial com o nome do país.'],
 ['EG','Uma carga vai do Mediterrâneo ao Mar Vermelho sem contornar a África. Por onde ela passa?','Canal de Suez',['Canal do Panamá','Canal de Corinto','Estreito de Bering'],'Essa ligação marítima atravessa o Egito e encurta rotas entre Europa e Ásia.','A passagem começa na região de Porto Saíde ao norte.'],
 ['IS','Na Islândia, água e vapor aquecidos no subsolo ajudam a aquecer edifícios. Qual recurso é usado?','Energia geotérmica',['Energia das marés','Energia solar','Energia eólica'],'O aproveitamento geotérmico utiliza calor do interior da Terra.','O prefixo geo se refere à Terra.'],
 ['CN','Na usina chinesa de Três Gargantas, qual fonte move as turbinas?','Água do rio Yangtzé',['Vento das monções','Calor de um vulcão','Ondas do Pacífico'],'A usina aproveita o desnível da água represada para gerar eletricidade.','Trata-se de uma hidrelétrica.'],
 ['BR','Em uma cadeia de produção brasileira, plantar e colher café pertence a qual setor?','Primário',['Secundário','Terciário','Quaternário'],'O cultivo é atividade primária. A torrefação industrial pertence ao setor secundário.','Pense no setor que inclui a agricultura.'],
 ['NL','O porto de Roterdã recebe contêineres que seguem pelo rio Reno. Qual vantagem geográfica aparece nesse exemplo?','Ligação entre navegação marítima e fluvial',['Acesso por uma cordilheira','Distância de todos os rios','Clima desértico permanente'],'A conexão fluvial facilita o transporte de cargas entre o litoral e o interior europeu.','Considere os dois tipos de via navegável utilizados.']
 ]);
 group(16,[
 ['NO','Por que muitos fiordes da Noruega são profundos e têm paredes íngremes?','Geleiras escavaram vales depois inundados pelo mar',['O vento empilhou dunas submarinas','O rio construiu um delta','Os corais formaram atóis'],'O recuo do gelo permitiu que o mar ocupasse os vales glaciais costeiros.','A origem desses vales envolve gelo em movimento.'],
 ['BD','Como os rios Ganges e Brahmaputra contribuem para formar um delta em Bangladesh?','Depositam sedimentos perto da foz',['Escavam fiordes com geleiras','Formam crateras vulcânicas','Erguem cadeias por dobramento'],'Um delta cresce quando a deposição de sedimentos compensa sua remoção pelas águas.','Pense no material que o rio carrega até o mar.'],
 ['ET','No Rift da África Oriental existem setores onde a crosta se estica. Que processo está em curso?','Afastamento de blocos tectônicos',['Avanço de uma geleira continental','Formação de um atol','Compactação de uma duna'],'A extensão da crosta favorece falhas e o rebaixamento de blocos do terreno.','Rifte está associado à distensão da crosta.'],
 ['BR','Uma chuva cai em um afluente e chega ao rio Amazonas. Como se chama o conjunto das terras drenadas por esse sistema?','Bacia hidrográfica',['Plataforma continental','Arquipélago','Istmo'],'Os divisores de águas separam uma bacia das bacias vizinhas.','É a área que alimenta uma rede de rios.'],
 ['ID','Por que há numerosos vulcões em ilhas como Java, na Indonésia?','Há zonas de subducção na região',['A chuva provoca erupções','A latitude equatorial cria magma','O vento abre crateras'],'Em zonas de subducção, uma placa mergulha sob outra e pode alimentar arcos vulcânicos.','A resposta envolve placas tectônicas.'],
 ['NZ','O que é um arquipélago, como o conjunto de ilhas que forma a Nova Zelândia?','Um grupo de ilhas',['Um vale glacial','Uma faixa de terra entre dois mares','Uma foz com sedimentos'],'A Nova Zelândia inclui as ilhas Norte e Sul e muitas ilhas menores.','Observe quantas porções de terra são separadas pelo mar.']
 ]);
 group(17,[
 ['US','Em que cidade fica a sede principal das Nações Unidas, onde se reúne a Assembleia Geral?','Nova York',['Genebra','Viena','Nairóbi'],'A ONU também mantém grandes escritórios nas outras três cidades.','A sede principal está nos Estados Unidos.'],
 ['NL','Em que cidade está a sede da Corte Internacional de Justiça, órgão judicial principal da ONU?','Haia',['Bruxelas','Paris','Berlim'],'A Corte resolve litígios entre Estados conforme sua jurisdição e emite pareceres consultivos.','Ela fica nos Países Baixos.'],
 ['ET','Qual cidade da Etiópia abriga a sede da União Africana?','Adis Abeba',['Nairóbi','Dacar','Acra'],'A União Africana é uma organização continental que reúne Estados africanos.','Procure a capital etíope.'],
 ['FR','França e Alemanha compartilham instituições como o Parlamento Europeu. A qual união pertencem?','União Europeia',['União Africana','Mercosul','ASEAN'],'A União Europeia possui instituições comuns e reúne países de várias partes da Europa.','O nome da organização se refere ao continente.'],
 ['BR','Brasil, Argentina, Paraguai e Uruguai assinaram em 1991 o tratado que deu origem a qual bloco?','Mercosul',['ASEAN','União Africana','União Europeia'],'O Tratado de Assunção formalizou o projeto do Mercado Comum do Sul.','O nome do bloco abrevia Mercado Comum do Sul.'],
 ['KE','Um encontro no escritório da ONU em Nairóbi acontece em qual país?','Quênia',['Etiópia','Uganda','Tanzânia'],'Nairóbi é a capital queniana e abriga um dos principais escritórios da ONU.','O país fica na África Oriental e tem litoral no Índico.']
 ]);
 group(9,[
 ['MX','Chichén Itzá, na península de Yucatán, preserva vestígios de qual civilização?','Maia',['Inca','Egípcia','Romana'],'El Castillo é uma das estruturas mais conhecidas do sítio mexicano.','A civilização ocupou áreas do atual México e da América Central.'],
 ['GR','Em que cidade fica a Acrópole onde se ergue o Partenon?','Atenas',['Roma','Istambul','Nápoles'],'A Acrópole foi construída sobre uma elevação rochosa acima da cidade.','Procure a capital da Grécia.'],
 ['US','Qual monumento fica em Liberty Island, na baía de Nova York?','Estátua da Liberdade',['Torre Eiffel','Portão de Brandemburgo','Big Ben'],'A estátua foi inaugurada em 1886 e marca a entrada pelo porto de Nova York.','A figura ergue uma tocha.'],
 ['CN','Que sistema de fortificações acompanha trechos montanhosos do norte da China?','Grande Muralha',['Linha do Equador','Canal da Mancha','Estrada Inca'],'A Grande Muralha reúne trechos construídos e modificados em diferentes períodos.','Seu nome descreve uma extensa construção defensiva.'],
 ['BR','Em que cidade brasileira fica o Cristo Redentor, no morro do Corcovado?','Rio de Janeiro',['Salvador','Brasília','Florianópolis'],'O Corcovado fica no Parque Nacional da Tijuca.','A cidade também abriga o Pão de Açúcar.']
 ]);
 group(10,[
 ['IT','De Roma, um viajante vai para a Sardenha. Qual mar do Mediterrâneo separa a ilha da Itália continental?','Mar Tirreno',['Mar de Bering','Mar Cáspio','Mar do Norte'],'O Tirreno banha a costa oeste da península Itálica.','O Adriático fica do outro lado da península.'],
 ['MA','Um navio sai do Atlântico em direção ao Mediterrâneo, passando entre Marrocos e Espanha. Que estreito ele cruza?','Gibraltar',['Bering','Malaca','Ormuz'],'O estreito de Gibraltar separa a Europa do norte da África.','Procure o estreito próximo ao sul da península Ibérica.'],
 ['US','Que estreito separa o Alasca da península russa de Chukotka?','Bering',['Gibraltar','Bósforo','Magalhães'],'Ele liga os mares de Bering e de Chukchi, entre a Ásia e a América do Norte.','Seu nome também designa o mar localizado ao sul da passagem.'],
 ['NO','Um navio ao norte do arquipélago de Svalbard segue para o Polo Norte. Em que oceano está?','Ártico',['Índico','Austral','Pacífico'],'O Ártico ocupa a região oceânica em torno do Polo Norte.','O oceano procurado fica no extremo norte.'],
 ['BR','Qual oceano recebe as águas dos rios Amazonas e São Francisco?','Atlântico',['Pacífico','Índico','Austral'],'A foz do São Francisco fica entre Alagoas e Sergipe.','Esse oceano banha toda a costa brasileira.']
 ]);
 group(11,[
 ['US','Que rio atravessa o Grand Canyon, no estado norte-americano do Arizona?','Colorado',['Mississippi','Reno','Tigre'],'O cânion expõe camadas rochosas ao longo do curso do rio.','O rio compartilha o nome com outro estado dos EUA.'],
 ['BR','Qual rio nasce na Serra da Canastra e chega ao mar entre Alagoas e Sergipe?','São Francisco',['Paraná','Tocantins','Madeira'],'A bacia do São Francisco liga áreas do Sudeste e do Nordeste brasileiro.','É conhecido como Velho Chico.'],
 ['FR','Que rio passa pelo centro de Paris e chega ao canal da Mancha?','Sena',['Tâmisa','Danúbio','Tibre'],'A Île de la Cité fica no Sena, em Paris.','O nome em português tem quatro letras.'],
 ['GB','Qual rio atravessa Londres antes de alcançar o Mar do Norte?','Tâmisa',['Sena','Ebro','Ródano'],'A ponte Tower Bridge cruza esse rio na capital britânica.','Em inglês, chama-se Thames.'],
 ['IT','Que rio passa pela cidade de Roma e deságua no Mar Tirreno?','Tibre',['Pó','Reno','Tejo'],'A antiga Roma se desenvolveu às margens desse rio.','Em italiano, o nome é Tevere.']
 ]);
 group(12,[
 ['TZ','Que montanha vulcânica da Tanzânia abriga o ponto mais alto da África?','Kilimanjaro',['Monte Quênia','Everest','Mont Blanc'],'O pico Uhuru é o ponto culminante do maciço do Kilimanjaro.','O nome começa com K e a montanha fica perto da fronteira queniana.'],
 ['IT','As Dolomitas, no nordeste da Itália, fazem parte de qual sistema montanhoso?','Alpes',['Andes','Atlas','Urais'],'As Dolomitas são conhecidas pelas torres e escarpas de rocha clara.','O sistema também abrange regiões da Suíça e da Áustria.'],
 ['ES','Em qual arquipélago espanhol está o vulcão Teide, na ilha de Tenerife?','Canárias',['Açores','Baleares','Cabo Verde'],'Tenerife fica no Atlântico, diante do noroeste da África.','É o arquipélago espanhol situado no Atlântico.'],
 ['MN','Que deserto se estende pelo sul da Mongólia e pelo norte da China?','Gobi',['Saara','Atacama','Sahel'],'O Gobi inclui vastas superfícies pedregosas e tem invernos frios.','O nome em português tem quatro letras.'],
 ['FR','Qual cadeia montanhosa acompanha grande parte da fronteira entre França e Espanha?','Pireneus',['Alpes','Apeninos','Bálcãs'],'Andorra situa-se nos Pireneus, entre os dois países.','É a cadeia onde se encontra o principado de Andorra.']
 ]);
 group(15,[
 ['PY','A hidrelétrica de Itaipu, no rio Paraná, pertence a quais dois países?','Brasil e Paraguai',['Paraguai e Bolívia','Brasil e Uruguai','Argentina e Chile'],'A usina está na região de Foz do Iguaçu e Hernandarias.','O Paraguai e seu vizinho a leste compartilham a usina.'],
 ['JP','Uma fábrica japonesa transforma aço em automóveis. A qual setor pertence essa produção?','Secundário',['Primário','Terciário','Extrativista'],'A indústria de transformação converte matérias-primas e componentes em outros produtos.','Procure o setor associado às fábricas.'],
 ['GR','Uma guia oferece passeios por sítios arqueológicos na Grécia. A que setor pertence esse trabalho?','Terciário',['Primário','Secundário','Extrativista'],'Serviços como guiamento turístico e hospedagem geram renda sem fabricar um bem material.','Trata-se de uma prestação de serviço.'],
 ['SG','Singapura se situa em uma rota marítima entre o Índico e o Pacífico. Que atividade se beneficia diretamente dessa posição?','Transbordo de cargas entre navios',['Mineração em geleiras','Extração de água de fiordes','Colheita de trigo polar'],'Portos de transbordo conectam rotas ao transferir contêineres entre embarcações.','Pense no que acontece num porto internacional.'],
 ['PE','Uma comunidade andina cultiva batatas em terraços. Por que construir esses degraus nas encostas?','Criar superfícies de cultivo em terreno inclinado',['Produzir neve permanente','Converter a montanha em litoral','Eliminar a altitude da região'],'Os terraços podem facilitar o manejo da água e reduzir a perda de solo.','Imagine plantar e irrigar em uma superfície mais plana.']
 ]);
 group(16,[
 ['IT','O vulcão Etna fica em qual ilha italiana?','Sicília',['Sardenha','Capri','Elba'],'O Etna se eleva no leste da Sicília, perto de Catânia.','A ilha fica junto à ponta da bota italiana.'],
 ['PE','Em uma vertente, a água segue para o Pacífico; na outra, para o lado amazônico dos Andes. O que separa essas drenagens?','Divisor de águas',['Recife de coral','Enseada','Foz de rio'],'Um divisor de águas é o limite topográfico entre bacias de drenagem.','A chuva escoa em direções diferentes de cada lado.'],
 ['MX','Na península de Yucatán, que processo em rochas calcárias favorece cavernas e cenotes?','Dissolução da rocha pela água',['Fusão de gelo continental','Acúmulo de cinzas na lava','Avanço de dunas de neve'],'A dissolução de rochas como o calcário ajuda a formar o relevo cárstico.','Pense na ação química da água sobre o calcário.'],
 ['MV','Nas Maldivas, que nome recebe um recife de coral em forma de anel, em torno de uma lagoa?','Atol',['Fiorde','Delta','Istmo'],'Os atóis podem sustentar pequenas ilhas de baixa altitude.','A estrutura envolve uma lagoa tropical.'],
 ['AU','Na Grande Barreira de Corais, que organismos constroem grande parte da estrutura calcária dos recifes?','Pólipos de coral',['Pinguins','Golfinhos','Tartarugas'],'As colônias de corais construtores produzem esqueletos de carbonato de cálcio.','São pequenos animais que vivem em colônias.']
 ]);
 group(17,[
 ['VA','Qual entidade ligada à Cidade do Vaticano é Estado observador não membro na ONU?','Santa Sé',['San Marino','Mônaco','Malta'],'A representação diplomática na ONU corresponde à Santa Sé.','Seu nome se refere à sede da Igreja Católica.'],
 ['PS','Além da Santa Sé, qual Estado possui a condição de Estado observador não membro na Assembleia Geral da ONU?','Estado da Palestina',['Líbano','Jordânia','Egito'],'A Assembleia Geral concedeu esse status à Palestina em 2012.','A resolução da Assembleia Geral foi a 67/19.'],
 ['AT','Em qual destes países fica o escritório das Nações Unidas em Viena?','Áustria',['Suíça','Bélgica','Hungria'],'Viena é uma das cidades com grandes escritórios da ONU fora de Nova York.','Viena é a capital desse país da Europa Central.'],
 ['CH','Em qual país fica o Palácio das Nações, sede do escritório da ONU em Genebra?','Suíça',['Suécia','França','Noruega'],'O edifício em Genebra já serviu à Liga das Nações, que antecedeu a ONU.','Procure o país em que se encontram Genebra e Berna.'],
 ['BE','Em qual cidade belga se concentra parte importante do trabalho da Comissão Europeia?','Bruxelas',['Amsterdã','Viena','Lisboa'],'Instituições da União Europeia têm sedes e locais de trabalho em várias cidades europeias.','É a capital da Bélgica.']
 ]);
 return questions;
})();
