// Each unit has a scenario, then ten prompts and their answers.
// Distractors come from other answers of the same unit. A third field can explain the answer.
const academyQuestions={
geo:[
['Básico: continentes e oceanos','No atlas da escola, você precisa etiquetar os lugares no mapa.',`
Em que continente fica o Brasil?|América do Sul
Em que continente fica o Japão?|Ásia
Em que continente fica a Nigéria?|África
Em que continente fica Portugal?|Europa
Em que continente fica a Austrália?|Oceania
Em que continente fica o Polo Sul?|Antártida
Qual oceano banha Fortaleza?|Atlântico
Qual é o oceano entre o Japão e a costa oeste dos Estados Unidos?|Pacífico
Qual oceano fica ao sul da Índia?|Índico
Qual oceano circunda o Polo Norte?|Ártico
`],
['Capitais','Uma agência precisa indicar as capitais num roteiro internacional.',`
Qual é a capital do Brasil?|Brasília
Qual é a capital da Argentina?|Buenos Aires
Qual é a capital do Chile?|Santiago
Qual é a capital do Peru?|Lima
Qual é a capital da Colômbia?|Bogotá
Qual é a capital do Uruguai?|Montevidéu
Qual é a capital de Portugal?|Lisboa
Qual é a capital da Espanha?|Madri
Qual é a capital do Japão?|Tóquio
Qual é a capital do Canadá?|Ottawa
`],
['Localização e fronteiras','Uma equipe logística confere as etiquetas dos destinos.',`
O que se estende a oeste de Portugal continental?|Oceano Atlântico, sem fronteira terrestre|Ao oeste de Portugal continental fica o oceano; a Espanha está a leste.
Qual país tem Santiago como capital e uma longa costa no Pacífico?|Chile
Qual país abriga as ilhas Galápagos?|Equador
Qual país abriga a cidade de Cusco?|Peru
Em qual país fica a cidade de Montevidéu?|Uruguai
Qual país tem fronteira terrestre com o Canadá pelo sul?|Estados Unidos
Qual país da Ásia abriga a cidade de Osaka?|Japão
Qual país europeu ocupa a maior parte da península Ibérica?|Espanha
Qual país abriga a cidade de Alexandria, perto do delta do Nilo?|Egito
Qual país tem Seul como capital?|Coreia do Sul
`],
['Regiões do Brasil','A equipe de uma feira nacional monta um painel de origens.',`
Qual unidade federativa tem Fortaleza como capital?|Ceará
Qual estado tem Recife como capital?|Pernambuco
Qual estado tem Manaus como capital?|Amazonas
Qual estado tem Belém como capital?|Pará
Qual estado tem Salvador como capital?|Bahia
Qual estado tem Belo Horizonte como capital?|Minas Gerais
Qual estado tem Curitiba como capital?|Paraná
Qual estado tem Florianópolis como capital?|Santa Catarina
Qual estado tem Porto Alegre como capital?|Rio Grande do Sul
Qual estado tem Cuiabá como capital?|Mato Grosso
`],
['Geografia física','Um grupo de campo precisa nomear as feições registradas no diário.',`
O rio se divide em canais e deposita sedimentos perto da foz. Que forma pode surgir?|Delta
Qual nome se dá ao ponto onde um rio nasce?|Nascente
Qual nome se dá a um rio que deságua em outro?|Afluente
Qual processo remove e transporta material do solo e das rochas?|Erosão
Qual processo acumula os materiais transportados pela água ou pelo vento?|Sedimentação
Qual termo descreve uma área de terra cercada por água por todos os lados?|Ilha
Como se chama uma área ligada ao continente e cercada de água por quase todos os lados?|Península
Qual linha imaginária separa os hemisférios Norte e Sul?|Linha do Equador
Qual é o nome das linhas imaginárias usadas para medir a longitude?|Meridianos
Como se chama a cadeia de montanhas na borda oeste da América do Sul?|Andes
`]
],
space:[
['Básico: Sistema Solar','Você está preenchendo a ficha de destinos de uma missão espacial.',`
Que estrela ilumina a Terra?|Sol
Qual é o satélite natural da Terra?|Lua
Qual planeta está mais perto do Sol?|Mercúrio
Qual planeta é conhecido como Planeta Vermelho?|Marte
Em qual planeta vivemos?|Terra
Qual planeta tem os anéis mais facilmente reconhecidos?|Saturno
Qual é o maior planeta do Sistema Solar?|Júpiter
Qual planeta tem um eixo de rotação muito inclinado e parece girar de lado?|Urano
Qual planeta é o mais distante do Sol entre os oito planetas?|Netuno
Qual planeta tem uma atmosfera espessa e uma superfície mais quente que a de Mercúrio?|Vênus
`],
['Observação do céu','No observatório, cada estação pede a identificação de um fenômeno.',`
A Lua passa entre a Terra e o Sol e projeta sombra sobre parte da Terra. O que ocorre?|Eclipse solar
A Lua atravessa a sombra da Terra. O que ocorre?|Eclipse lunar
Que fase ocorre quando vemos todo o disco lunar iluminado?|Lua cheia
Que fase ocorre quando o lado iluminado aponta quase todo para longe da Terra?|Lua nova
Como se chama o rastro luminoso de um pequeno corpo ao atravessar a atmosfera?|Meteoro
Como se chama o fragmento que sobrevive à passagem e chega ao chão?|Meteorito
Como se chama o movimento da Terra em torno do próprio eixo?|Rotação
Como se chama o movimento da Terra ao redor do Sol?|Translação
Qual unidade representa a distância percorrida pela luz em um ano?|Ano-luz
Que instrumento óptico facilita observar objetos celestes distantes?|Telescópio
`],
['Luas e pequenos corpos','Você compara imagens recebidas por uma estação espacial.',`
Qual lua de Júpiter é famosa por seu intenso vulcanismo?|Io
Qual lua de Júpiter tem uma crosta de gelo e indícios de oceano subterrâneo?|Europa
Qual é a maior lua de Júpiter e do Sistema Solar?|Ganimedes
Qual grande lua de Saturno tem atmosfera densa e lagos de hidrocarbonetos?|Titã
Qual lua de Saturno produz plumas de gelo perto do polo sul?|Encélado
Qual é a maior lua de Netuno?|Tritão
Qual das duas luas de Marte orbita mais perto do planeta?|Fobos
Qual planeta anão está no cinturão principal de asteroides?|Ceres
Qual planeta anão é conhecido por sua região clara em forma de coração?|Plutão
Que nome recebe um corpo rico em gelo que pode desenvolver cauda perto do Sol?|Cometa
`],
['Exploração espacial','A equipe do museu precisa corrigir os nomes na exposição.',`
Qual foi o primeiro satélite artificial a orbitar a Terra?|Sputnik 1
Qual missão levou os primeiros humanos a pousar na Lua?|Apollo 11
Qual pessoa foi a primeira a viajar ao espaço?|Yuri Gagarin
Qual pessoa foi a primeira a pisar na Lua?|Neil Armstrong
Qual missão trouxe amostras do asteroide Bennu?|OSIRIS-REx
Qual veículo marcou a primeira operação bem-sucedida de um rover em Marte?|Sojourner
Qual rover da NASA pousou na cratera Jezero em 2021?|Perseverance
Qual telescópio espacial foi lançado em 1990 e observa em luz visível, ultravioleta e infravermelho próximo?|Hubble
Qual telescópio espacial lançado em 2021 é voltado principalmente ao infravermelho?|James Webb
Qual sonda da missão Cassini-Huygens desceu até a superfície de Titã?|Huygens
`],
['Estrelas e galáxias','Seu grupo organiza um guia de astronomia para novos observadores.',`
Qual é o nome da galáxia em que está o Sistema Solar?|Via Láctea
Qual galáxia grande e próxima também é conhecida como M31?|Andrômeda
Como se chama a nuvem de gás e poeira em que estrelas podem se formar?|Nebulosa
Qual processo gera a energia do Sol a partir de núcleos leves?|Fusão nuclear
Qual é o nome de uma explosão estelar que pode marcar o fim de uma estrela massiva?|Supernova
Qual remanescente muito denso pode emitir pulsos regulares de radiação?|Pulsar
Qual nome recebe a região cujo campo gravitacional impede a luz de escapar do seu interior?|Buraco negro
Como se chama o planeta que orbita uma estrela fora do Sistema Solar?|Exoplaneta
Qual técnica procura quedas periódicas de brilho quando um planeta passa na frente de uma estrela?|Método do trânsito
Qual remanescente é esperado após a fase de gigante vermelha do Sol?|Anã branca
`]
],
robot:[
['Básico: peças do robô','Na oficina, você escolhe a peça certa para cada função.',`
Que componente armazena energia para uso sem tomada?|Bateria
Que componente transforma energia elétrica em rotação?|Motor
Que componente detecta obstáculos à frente?|Sensor de distância
Que componente mede a iluminação do ambiente?|Sensor de luz
Que componente interpreta entradas e envia comandos?|Controlador
Que peça transmite movimento usando dentes encaixados?|Engrenagem
Que peça permite rolar pelo chão?|Roda
Qual estrutura sustenta peças e placas?|Chassi
Que mecanismo segura e solta objetos?|Garra
O que permite ao operador desligar rapidamente a máquina?|Botão de emergência
`],
['Comandos e percurso','Você orienta um robô num tabuleiro. Cada comando age na direção em que ele aponta.',`
Apontando para o norte, qual comando leva o robô uma casa para o norte?|Avançar
Como ir uma casa ao sul sem mudar a orientação norte do robô?|Recuar
Para onde aponta após virar à direita partindo do norte?|Leste
Para onde aponta após virar à esquerda partindo do norte?|Oeste
Para onde aponta após meia-volta partindo do norte?|Sul
Para onde aponta após duas viradas à direita partindo do sul?|Norte
O que deve fazer antes de atravessar uma passagem detectada como bloqueada?|Parar e verificar
Qual bloco repete o mesmo movimento cinco vezes?|Laço de repetição
Que comando indica pegar uma peça com a garra?|Fechar a garra
Que comando mantém o robô parado por dois segundos?|Aguardar
`],
['Sensores e decisões','Na pista de testes, combine cada medição com o sensor adequado.',`
Qual dispositivo detecta visualmente um marcador colorido?|Câmera
Qual sensor usa ecos de som para estimar distância?|Ultrassônico
Qual componente é acionado quando o para-choque toca um objeto?|Sensor de contato
Que instrumento mede temperatura?|Termômetro
Qual sensor mede aceleração?|Acelerômetro
Qual sensor mede a velocidade angular?|Giroscópio
Qual componente registra a rotação do eixo para estimar deslocamento?|Encoder
Qual instrumento ajuda a detectar a direção do campo magnético terrestre?|Magnetômetro
Qual receptor estima posição usando sinais de satélites?|Receptor GNSS
Qual sensor pode detectar o contraste de uma linha preta na pista?|Sensor de refletância
`],
['Controle e segurança','O robô transporta peças. Você precisa escolher a estratégia adequada.',`
O robô deve reduzir a velocidade quando a distância medida fica pequena. Que ideia ele usa?|Realimentação
Para ligar ao alcançar uma pressão e só desligar abaixo de um limite menor, o que usar?|Histerese
O que usar para impedir que o garfo ultrapasse o fim físico do trilho?|Limite de curso
O que disparar quando a leitura fica inválida e o deslocamento se torna arriscado?|Parada segura
Qual ajuste relaciona a leitura do sensor a valores de referência medidos?|Calibração
Que ajuste ajuda a reduzir a influência de oscilações breves na leitura?|Filtragem
Que recurso evita que um programa travado deixe o robô ativo indefinidamente?|Temporizador de supervisão
Qual variável você limita para evitar partidas bruscas?|Aceleração
Qual variável indica o quanto a junta girou?|Ângulo
O que usar para manter fisicamente pessoas fora do alcance do braço?|Barreira de proteção
`],
['Oficina de diagnóstico','Você compara o comportamento observado com as condições do teste.',`
A bateria está cheia, mas não há tensão na placa. Que conexão investigar primeiro?|Caminho de alimentação
A leitura varia quando o sensor fica parado. Que fenômeno você deve medir?|Ruído da leitura
Uma roda gira ao contrário com o comando de avançar. O que revisar?|Sentido do acionamento
O robô faz curvas quando as duas rodas deveriam avançar igual. Compare primeiro o quê?|Velocidades das rodas
O motor aquece só quando a roda está presa. Que causa física verificar?|Travamento mecânico
O robô perde o rumo após trocar pneus de diâmetro diferente. Que parâmetro recalibrar?|Distância por rotação
Vários sensores falham ao ligar motores ao mesmo tempo. Que medição pode esclarecer a falha?|Queda de tensão
Uma mudança no código corrigiu a rota. Qual ação confirma o resultado?|Repetir o teste original
Dois defeitos aparecem ao mesmo tempo. Como reduzir o número de hipóteses?|Testar um subsistema por vez
Você precisa reproduzir uma falha intermitente. O que registrar durante a execução?|Leituras e comandos com horários
`]
],
logic:[
['Básico: sequências','Seu painel de pistas pede o próximo número de cada sequência.',`
Some 3 por passo: 3, 6, 9, 12. Qual é o próximo?|15
Dobre por passo: 2, 4, 8, 16. Qual é o próximo?|32
Subtraia 4 por passo: 24, 20, 16, 12. Qual é o próximo?|8
Some os dois anteriores: 1, 1, 2, 3, 5. Qual é o próximo?|8
Use os quadrados consecutivos: 1, 4, 9, 16. Qual é o próximo?|25
Triplique por passo: 1, 3, 9. Qual é o próximo?|27
Tire a metade por passo: 96, 48, 24. Qual é o próximo?|12
Alterne 4 e 9: 4, 9, 4, 9, 4. Qual é o próximo?|9
Aumente o salto em 1 por passo: 1, 2, 4, 7, 11. Qual é o próximo?|16
Some 10 por passo: 7, 17, 27, 37. Qual é o próximo?|47
`],
['Condições','Você testa regras de acesso. Indique a decisão prevista no caso descrito.',`
A porta abre se o código for 42. O código digitado é 24. O que ela faz?|Permanece fechada
Se a bateria estiver abaixo de 20%, o robô para. A bateria está em 20%. O que ele faz?|Continua em movimento
Se a nota for pelo menos 70, o aluno passa. A nota é 70. Qual resultado?|Aprovado
Se o saldo for menor que o preço, o caixa rejeita. O saldo é 9 e o preço é 10. Qual resultado?|Compra rejeitada
Se a senha estiver incorreta, o sistema solicita outra. Ela está correta. O que ocorre?|A senha é aceita
Se o peso exceder 10 kg, o sistema cobra taxa. O peso é 10 kg. O que ocorre?|Nenhuma taxa
Se faltar estoque, a tela mostra um aviso. Há zero unidades. Qual aviso aparece?|Sem estoque
Se a temperatura for 30 graus ou mais, o ventilador liga. Está em 31 graus. O que ocorre?|O ventilador liga
Se o botão for pressionado, um cronômetro reinicia. O botão foi pressionado. O que ocorre?|O tempo volta a zero
Se o carrinho estiver vazio, o pedido fica pendente. Há um item e pagamento aprovado. Qual resultado é compatível?|Pedido confirmado
`],
['Repetições','Você conta quantas operações um programa executa.',`
O robô avança 2 casas por repetição. Quantas casas percorre em 4 repetições?|8
Uma luz acende e apaga 3 vezes. Quantas vezes a ação de acender acontece?|3
Uma instrução imprime 3 linhas por execução. Quantas imprime em 5 execuções?|15
Há 4 grupos com 6 fichas em cada. Quantas fichas há?|24
Um laço soma 5 a um contador que começa em zero. Qual o total após 7 repetições?|35
Um laço externo roda 2 vezes e aciona outro com 5 ações. Qual o total de ações internas?|10
Um laço começa com 18 e tira 2 a cada passo. Quantas iterações até zero?|9
De 1 até 6, inclusive, quantas vezes o bloco roda se incrementa de um em um?|6
De 0 até 10, inclusive, quantos valores são visitados saltando de 2 em 2?|6
Um painel exibe 7 sinais por rodada. Qual o total em 3 rodadas?|21
`],
['Operadores lógicos','O painel combina condições. Você precisa identificar a regra usada.',`
O acesso exige cartão e senha ao mesmo tempo. Qual operador une as duas condições?|E
Basta apresentar cartão ou senha. Também é permitido ter os dois. Qual operador?|OU inclusivo
A luz acende quando o sensor não detecta movimento. Qual operação inverte a leitura?|NÃO
O bônus exige exatamente uma das duas credenciais. Qual operador corresponde?|OU exclusivo
A regra só passa quando os dois valores coincidem. Qual comparação?|Igualdade
A tela alerta quando os dois valores não coincidem. Qual comparação?|Diferença
O peso precisa exceder 20 kg, sem aceitar 20 kg. Qual comparação?|Maior estrito
A nota mínima é 70, inclusive. Qual comparação expressa essa regra?|Maior ou igual
A idade precisa ficar abaixo de 18, sem aceitar 18. Qual comparação?|Menor estrito
A capacidade é de no máximo 8 pessoas. Qual comparação exprime a regra?|Menor ou igual
`],
['Depuração','Você revisa os erros encontrados em diferentes testes.',`
Era para somar 2, mas diminuiu 2 em todos os testes. O que revisar primeiro?|Operação aritmética
A contagem deveria iniciar em zero, mas inicia em 10. Qual parte investigar?|Valor inicial
O laço processa 9 de 10 itens, sempre deixando o último de fora. O que investigar?|Limite do laço
O programa nunca sai do laço porque o contador não muda. O que falta?|Atualização do contador
O sistema ordena 10 antes de 2 porque ambos foram armazenados como texto. O que rever?|Tipo dos dados
Uma regra de soma funciona, mas a divisão falha quando o denominador é zero. O que tratar?|Caso de denominador zero
Após uma correção, qual passo confirma a solução do caso que falhava?|Repetir o teste original
Você quer ver como uma variável muda por etapa. Que recurso usar?|Registro de execução
Um novo código quebrou um caso que antes funcionava. Que classe de teste detecta isso?|Teste de regressão
Você precisa reproduzir sozinho um erro relatado. Qual informação pedir?|Entradas e passos para reproduzir
`]
]
};
Object.assign(academyQuestions,{
history:[
['Básico: Brasil','Você organiza etiquetas para uma linha do tempo do Brasil.',`
Qual processo político foi proclamado em 1822?|Independência do Brasil
Que lei aboliu legalmente a escravidão no Brasil em 1888?|Lei Áurea
Que acontecimento substituiu a monarquia brasileira em 1889?|Proclamação da República
Que cidade se tornou capital federal em 1960?|Brasília
Que período começou com o golpe de 1937 liderado por Vargas?|Estado Novo
Qual texto promulgado em 1988 estabeleceu a atual ordem constitucional?|Constituição Federal de 1988
Qual plano econômico de 1994 deu origem à moeda atual?|Plano Real
Qual levante de 1789 em Minas Gerais foi associado a Tiradentes?|Inconfidência Mineira
Que processo levou a família real portuguesa ao Brasil em 1808?|Transferência da corte portuguesa
Qual acontecimento de 1964 deu início à ditadura militar brasileira?|Golpe de 1964
`],
['História mundial','O museu perdeu as etiquetas de dez acontecimentos.',`
Que processo de 1789 na França derrubou a ordem do Antigo Regime?|Revolução Francesa
Que conflito teve a invasão alemã da Polônia em 1939 como marco inicial na Europa?|Segunda Guerra Mundial
Que conflito teve início em 1914 após uma crise envolvendo o assassinato de Francisco Ferdinando?|Primeira Guerra Mundial
Que transformação iniciada na Grã-Bretanha difundiu fábricas e máquinas a vapor?|Revolução Industrial
Que instituição internacional foi fundada em 1945 para promover a cooperação entre países?|Organização das Nações Unidas
Qual período de rivalidade entre Estados Unidos e União Soviética se consolidou após a Segunda Guerra?|Guerra Fria
Que estrutura, símbolo da divisão alemã, teve seus postos de fronteira abertos em 1989?|Muro de Berlim
Que evento de 1917 levou os bolcheviques ao poder na Rússia?|Revolução de Outubro
Que processo político em 1776 produziu a declaração das treze colônias americanas?|Independência dos Estados Unidos
Que acordo de 1919 estabeleceu condições de paz entre os Aliados e a Alemanha?|Tratado de Versalhes
`],
['Fontes históricas','No arquivo, escolha o tipo de fonte que melhor atende a cada pedido.',`
Para ler como um morador registrava diariamente o que via, qual documento procurar?|Diário pessoal
Para ver o desenho oficial de ruas e bairros de uma época, qual fonte procurar?|Mapa histórico
Para ouvir a memória de quem viveu um evento, qual fonte produzir?|Entrevista de história oral
Para saber como uma empresa anunciava seu produto no passado, qual peça buscar?|Anúncio publicitário
Para checar o texto normativo publicado por um governo, qual documento usar?|Diário oficial
Para estimar os habitantes registrados por município, qual registro buscar?|Censo demográfico
Para comparar as manchetes publicadas no dia do evento, qual fonte acessar?|Jornais da época
Para examinar o material de uma ferramenta antiga escavada, que tipo de fonte usar?|Artefato arqueológico
Para observar como as pessoas aparecem vestidas em uma imagem produzida no período, o que consultar?|Fotografia de época
Para investigar uma negociação feita à distância entre dois líderes, qual registro pode ter sobrevivido?|Correspondência
`],
['Leitura crítica de fontes','Dois registros sobre um mesmo acontecimento divergem. Escolha a abordagem adequada.',`
Um cartaz eleitoral promete resolver todos os problemas. O que investigar primeiro?|Intenção de convencer eleitores
Uma carta tem uma assinatura de autenticidade incerta. Qual passo é útil?|Comparar com registros de procedência conhecida
Um depoimento foi gravado décadas depois do evento. Que característica avaliar?|Distância temporal e memória
Para validar um número citado em um jornal, qual procedimento é mais sólido?|Buscar fontes independentes sobre a mesma contagem
Uma foto omite o que havia fora do enquadramento. O que considerar?|Limites do recorte visual
Um documento usa uma palavra com sentido antigo. Como interpretá-la?|Investigar o contexto linguístico da época
Uma fonte nomeia só os líderes. Como investigar os outros participantes?|Procurar registros de diferentes grupos
Um autor escreve antes de a guerra acabar. Qual limite importa para sua interpretação?|O autor desconhecia os desfechos posteriores
Um gráfico não informa sua origem. O que buscar antes de usá-lo?|Método e procedência dos dados
Dois jornais copiam o mesmo comunicado. O que isso indica?|As versões não são confirmações independentes
`],
['Cronologia e mudanças','Você revisa as datas dos destaques da exposição.',`
Em que ano ocorreu a Independência do Brasil?|1822
Em que ano foi assinada a Lei Áurea?|1888
Em que ano ocorreu a Proclamação da República no Brasil?|1889
Em que ano foi inaugurada Brasília?|1960
Em que ano foi promulgada a atual Constituição brasileira?|1988
Em que ano a Apollo 11 pousou na Lua?|1969
Em que ano foi fundada a Organização das Nações Unidas?|1945
Em que ano começou a Primeira Guerra Mundial?|1914
Em que ano começou a Segunda Guerra Mundial na Europa?|1939
Em que ano foram abertos os postos de fronteira no Muro de Berlim?|1989
`]
],
philosophy:[
['Básico: argumentação','Num clube de debates, você identifica o papel de cada elemento da conversa.',`
Que nome recebe a afirmação que o argumento tenta sustentar?|Conclusão
Que nome recebe uma afirmação usada para sustentar a conclusão?|Premissa
Como se chama um caso que contraria uma regra formulada para todos os casos?|Contraexemplo
Que nome recebe a passagem das razões para uma conclusão?|Inferência
O que se apresenta para mostrar como uma regra se aplica a um caso concreto?|Exemplo
Como se chama a tentativa de dizer o que um termo significa?|Definição
Como se chama a razão apresentada contra uma afirmação?|Objeção
Qual característica falta quando duas afirmações se negam mutuamente no mesmo sentido?|Consistência
Que nome recebe uma afirmação provisória proposta para investigação?|Hipótese
Como se chama um conjunto de motivos que defende uma conclusão?|Argumento
`],
['Desvios de raciocínio','Você analisa frases do debate para identificar a falha predominante.',`
Uma pessoa descarta uma ideia só porque não gosta de quem a apresentou. Qual a falha?|Ataque pessoal
Alguém muda a proposta de reduzir desperdício para abolir todo consumo e ataca essa versão. Qual é a falha?|Espantalho
Após dois atrasos, uma pessoa conclui que todo transporte público do país atrasa. Qual a falha?|Generalização apressada
Alguém afirma que só existem duas soluções, embora haja uma terceira viável. Qual a falha?|Falso dilema
Um produto vendeu mais depois de trocar a embalagem e alguém afirma, só por isso, que a embalagem causou a alta. Qual a falha?|Falsa causa
O texto diz que uma regra é correta porque sempre se fez assim. Qual o apelo empregado?|Apelo à tradição
Uma afirmação é dada como verdadeira apenas porque é popular. Qual o apelo empregado?|Apelo à maioria
O argumento defende que a regra é justa dizendo apenas que ela não é injusta. Qual a falha?|Raciocínio circular
Uma celebridade sem experiência em eletrônica é citada como prova de que um circuito é seguro. Qual a falha?|Apelo à autoridade inadequada
Alguém rejeita discutir custos e desvia a conversa para a cor do papel. O que ocorreu?|Desvio de assunto
`],
['Diálogo e conhecimento','Um grupo quer investigar melhor o que afirma saber.',`
O que fazer quando duas pessoas usam a palavra justo com sentidos diferentes?|Explicitar os sentidos do termo
Uma afirmação geral parece convincente. Como testar seu alcance?|Procurar um contraexemplo
Um colega usa um dado que ninguém consegue localizar. Qual pergunta convém fazer?|Qual é a fonte do dado?
Uma conclusão depende de uma razão implícita. Qual é o próximo passo?|Identificar a premissa omitida
Uma ideia contraria a sua. O que ajuda a compreendê-la antes de discordar?|Reformular a ideia com as palavras de quem a defende
A definição vale para casos óbvios mas falha em casos de fronteira. O que fazer?|Ajustar os critérios da definição
A pergunta pressupõe um fato contestado. Como proceder?|Examinar o pressuposto
Surge evidência incompatível com uma hipótese. Que atitude é justificável?|Reavaliar a hipótese
Dois argumentos chegam à mesma conclusão por caminhos diferentes. O que comparar?|As razões e sua relação com a conclusão
Você quer verificar se todos aplicariam uma regra da mesma maneira. O que pedir?|Aplicar a regra ao mesmo caso de teste
`],
['Ética e justiça','O conselho comunitário discute critérios para decisões coletivas.',`
Se cada pessoa receber a mesma quantidade, qual critério se aplica?|Distribuição igual
Se o recurso priorizar quem está em situação mais grave, qual critério orienta a decisão?|Prioridade por necessidade
Se a distribuição seguir o esforço demonstrado, qual critério se aplica?|Mérito
Se uma pessoa pode aceitar ou recusar após entender a proposta, qual princípio é valorizado?|Autonomia
Se a decisão considera sobretudo os efeitos em todos os envolvidos, em que dá ênfase?|Consequências
Se uma regra é seguida por obrigação moral mesmo quando o resultado seria vantajoso, em que dá ênfase?|Dever
Se uma pessoa avalia que atitude expressa honestidade e coragem, que abordagem usa?|Ética das virtudes
Se o processo recusa privilégios porque a regra deve ser aplicada a todos os casos equivalentes, qual ideia aparece?|Imparcialidade
Se uma pessoa ouve os grupos afetados antes de decidir, qual prática está adotando?|Deliberação participativa
Se o conselho publica as razões por trás da decisão, qual característica reforça?|Transparência
`],
['Evidências e revisão','Você avalia o que uma observação realmente permite concluir.',`
Que elemento enfraquece uma regra que pretende valer sempre?|Um único contraexemplo confirmado
Para estimar preferências da escola inteira, que escolha ajuda a evitar viés?|Incluir participantes de diferentes turmas
Você quer separar o efeito de uma mudança do efeito de outros fatores. Que comparação ajuda?|Comparar grupos semelhantes que diferem na mudança investigada
Um teste tem resultados contraditórios ao ser repetido. Qual ação faz sentido?|Investigar a diferença entre os testes
Um artigo apresenta uma associação, mas não testa mecanismos nem controla fatores. O que ele sustenta diretamente?|Associação entre as variáveis
Uma previsão não pode ser contrariada por qualquer observação. Qual limite ela apresenta?|Ausência de teste capaz de refutá-la
Seu grupo registra apenas relatos que concordam com a hipótese. Que risco aparece?|Viés de confirmação
Um testemunho isolado sustenta mais fortemente qual tipo de afirmação?|Relato de um caso
Que prática ajuda outros pesquisadores a verificar a mesma análise?|Publicar dados e critérios de avaliação
Uma nova evidência contradiz a conclusão original. Qual registro é intelectualmente honesto?|Documentar o motivo da revisão
`]
],
business:[
['Básico: clientes e necessidades','Uma equipe quer entender o mercado antes de construir o produto.',`
O que investigar antes de escolher a primeira funcionalidade?|O problema que os clientes enfrentam
Que pessoa deve ser ouvida para entender a rotina de uso?|Quem usa a solução no dia a dia
Como descrever um conjunto de clientes com necessidades semelhantes?|Segmento de clientes
Que frase explica o benefício central entregue ao cliente?|Proposta de valor
Qual pergunta produz exemplos concretos sobre um problema?|Como resolveu esse problema na última vez?
Qual registro mostra que a necessidade aparece repetidamente?|Frequência do problema em situações reais
Qual informação mostra o custo de continuar com o problema?|Tempo ou dinheiro perdido hoje
O cliente usa uma planilha para contornar o problema. Como classificar essa planilha?|Alternativa atual
Qual sinal mostra disposição de experimentar, mesmo antes de construir tudo?|Aceitação de participar de um piloto
Quem geralmente aprova a contratação numa empresa?|Responsável pela decisão de compra
`],
['Experimentos e piloto','Você tem pouco orçamento e precisa testar hipóteses rapidamente.',`
Como testar interesse por um serviço antes de automatizá-lo?|Oferecer um piloto manual
Qual versão concentra só o essencial para validar uma hipótese?|Produto mínimo viável
O que definir antes de iniciar um teste para interpretar o resultado?|Critério de sucesso
Que técnica compara duas páginas com a mesma oferta, variando um elemento?|Teste A/B
Qual métrica mostra a fração de visitantes que se cadastrou?|Taxa de conversão
Qual métrica mostra quantos clientes continuam usando o produto após um período?|Retenção
O piloto mostra que usuários abandonam numa etapa específica. O que investigar?|Atrito naquela etapa
Que fonte ajuda a descobrir por que alguém abandonou?|Entrevista de acompanhamento
Como registrar uma suposição que ainda precisa de verificação?|Hipótese de teste
O experimento falhou repetidamente. O que considerar antes de aumentar gastos?|Rever a abordagem com as evidências
`],
['Preços e custos','A equipe da feira confere os cálculos em reais.',`
Um item custa R$ 8 e vende por R$ 20. Quanto sobra antes dos custos fixos?|R$ 12
Venda de 6 itens a R$ 15. Qual a receita total?|R$ 90
Aluguel de R$ 70 e material de R$ 30. Qual o gasto total?|R$ 100
Receita de R$ 240 e gastos de R$ 180. Qual o lucro?|R$ 60
Um kit reúne peças de R$ 7, R$ 4 e R$ 5. Quanto custa montar?|R$ 16
Cem unidades custam R$ 300 em material. Qual o custo de material por unidade?|R$ 3
Um serviço de R$ 120 recebeu desconto de R$ 25. Qual é o preço final?|R$ 95
Onze itens a R$ 2 cada. Quanto é o custo total?|R$ 22
Uma atividade vendeu 4 pacotes de R$ 25 e gastou R$ 50. Qual foi o lucro?|R$ 50
Uma venda de R$ 85 teve custo variável de R$ 40. Quanto contribui para cobrir os custos fixos?|R$ 45
`],
['Operação e métricas','Na reunião comercial, associe cada medida ou prática ao seu uso.',`
Que documento organiza entradas e saídas conforme as datas de pagamento?|Fluxo de caixa
Que medida divide a receita pelo número de compras?|Ticket médio
Como se chama o custo médio para conquistar um novo cliente?|Custo de aquisição
Qual etapa acontece depois da compra e ajuda a orientar o novo cliente?|Integração do cliente
Qual registro mostra quantas unidades ainda podem ser vendidas?|Controle de estoque
Qual medida combina contribuição por unidade e custos fixos para indicar quantas vendas cobrem os gastos?|Ponto de equilíbrio
Qual documento reúne previsões de gastos para um período?|Orçamento
Qual medida acompanha quantos clientes deixaram o serviço no período?|Taxa de cancelamento
Como se chama a sequência de etapas do primeiro contato ao fechamento?|Funil de vendas
Qual ferramenta registra conversas e oportunidades com clientes?|CRM
`],
['Feira de bairro','Você precisa escolher uma decisão para cada situação de um pequeno negócio.',`
O estoque acaba antes do meio-dia em dois dias seguidos. O que vale testar?|Aumentar moderadamente o estoque
Produtos perecíveis sobram todo dia. Que ação reduz perda imediata?|Produzir lotes menores
O lucro é positivo, mas o caixa está vazio porque clientes pagam no mês seguinte. O que revisar?|Prazos de recebimento e pagamento
O bairro tem dois públicos com necessidades muito diferentes. Qual primeiro passo?|Testar ofertas por segmento
Um produto campeão tem receita alta mas margem quase nula. O que medir antes de promovê-lo?|Contribuição por unidade
Você depende de um fornecedor que falta com frequência. Qual ação reduz esse risco?|Qualificar um fornecedor alternativo
Muitos visitantes perguntam o preço e saem porque ele não está visível. Qual mudança testar?|Exibir o preço de forma clara
Promoções em dois dias diferentes tiveram clima e horários muito distintos. Como comparar melhor?|Testar em condições mais comparáveis
A equipe leva tempo demais explicando como pedir. O que testar primeiro?|Simplificar as instruções do pedido
Um kit funciona bem no bairro. Antes de abrir outra unidade, como reduzir o risco?|Fazer um piloto no novo bairro
`]
]
});
