// Dicionário Bíblico — Bíblia Harpa Offline
// ~400 verbetes em português, organizados alfabeticamente
const DICIONARIO_BIBLICO = {
  "Aarão": {
    def: "Irmão mais velho de Moisés e primeiro sumo sacerdote de Israel. Era da tribo de Levi. Deus o escolheu como porta-voz de Moisés diante do Faraó. Cometeu o pecado do bezerro de ouro no deserto.",
    refs: ["Êx 4:14", "Êx 28:1", "Êx 32:1-6", "Hb 5:4"]
  },
  "Abismo": {
    def: "Lugar de profundeza extrema. Na Bíblia refere-se ao reino dos mortos (Sheol), ao abismo das águas primordiais ou ao lugar de confinamento de demônios. No Apocalipse, é a prisão de Satanás.",
    refs: ["Sl 71:20", "Lc 8:31", "Ap 9:1", "Ap 20:3"]
  },
  "Abraão": {
    def: "Patriarca e pai da fé. Chamado por Deus em Ur dos Caldeus, recebeu a promessa de que seria pai de uma grande nação e que nele seriam abençoadas todas as famílias da terra. Seu nome original era Abrão.",
    refs: ["Gn 12:1-3", "Gn 17:5", "Rm 4:11", "Hb 11:8"]
  },
  "Adão": {
    def: "Primeiro ser humano criado por Deus, formado do pó da terra. Recebeu o sopro de vida divino e domínio sobre toda a criação. Sua desobediência introduziu o pecado no mundo.",
    refs: ["Gn 1:26-27", "Gn 2:7", "Rm 5:12", "1Co 15:45"]
  },
  "Adoração": {
    def: "Reverência, louvor e submissão a Deus. Envolve o ser inteiro — corpo, alma e espírito. Pode ser expressa em oração, canto, sacrifício e obediência. Jesus declarou que verdadeiros adoradores adoram em espírito e verdade.",
    refs: ["Jo 4:23-24", "Rm 12:1", "Sl 95:6", "Ap 4:10"]
  },
  "Adultério": {
    def: "Relação sexual entre pessoa casada e alguém que não seja seu cônjuge. Proibido no sétimo mandamento. Jesus ampliou o conceito, incluindo o desejo no coração como adultério.",
    refs: ["Êx 20:14", "Mt 5:27-28", "Jo 8:3-11", "Hb 13:4"]
  },
  "Advocacia": {
    def: "Cristo exerce o papel de advogado (parakletos) dos crentes perante o Pai, intercedendo por eles. O Espírito Santo também intercede pelos santos.",
    refs: ["1Jo 2:1", "Rm 8:26-27", "Hb 7:25"]
  },
  "Agape": {
    def: "Palavra grega que designa o amor incondicional e sacrificial de Deus. Diferente de eros (amor romântico) e philia (amizade). É o amor descrito em 1 Coríntios 13 e demonstrado na cruz.",
    refs: ["Jo 3:16", "1Co 13:4-7", "1Jo 4:8", "Rm 5:8"]
  },
  "Aliança": {
    def: "Acordo solene entre Deus e pessoas ou povos. As principais alianças bíblicas são: com Noé (arco-íris), com Abraão (circuncisão), com Moisés (lei), com Davi (reino eterno) e a Nova Aliança em Cristo.",
    refs: ["Gn 9:13", "Gn 15:18", "Jr 31:31-33", "Lc 22:20"]
  },
  "Aleluia": {
    def: "Expressão hebraica que significa 'Louvai ao Senhor'. Usada em salmos de louvor e adoração. Aparece no NT principalmente no Apocalipse, nas cenas de adoração celestial.",
    refs: ["Sl 106:1", "Sl 150:1", "Ap 19:1", "Ap 19:6"]
  },
  "Alma": {
    def: "Parte imaterial do ser humano. Em hebraico 'nephesh' e em grego 'psyche'. Refere-se à vida, ao ser interior, ao eu. A Bíblia mostra que a alma sobrevive à morte corporal e tem destino eterno.",
    refs: ["Gn 2:7", "Mt 10:28", "Mt 16:26", "Sl 23:3"]
  },
  "Amor": {
    def: "Atributo central de Deus — 'Deus é amor' (1Jo 4:8). O amor a Deus e ao próximo são os maiores mandamentos. O amor cristão (agape) é incondicional, sacrificial e não egoísta.",
    refs: ["1Jo 4:8", "Mt 22:37-39", "Jo 15:13", "1Co 13:13"]
  },
  "Anjo": {
    def: "Ser espiritual criado por Deus para servir como mensageiro e ministrador. São seres pessoais, inteligentes e poderosos, mas criados e inferiores a Deus. Ministram aos herdeiros da salvação.",
    refs: ["Sl 103:20", "Hb 1:14", "Lc 1:26-28", "Mt 18:10"]
  },
  "Anticristo": {
    def: "Opositor de Cristo. João usa o termo para falsos mestres que negam que Jesus é o Cristo e veio em carne. No sentido escatológico, representa o líder da apostasia final antes do retorno de Cristo.",
    refs: ["1Jo 2:18", "1Jo 4:3", "2Ts 2:3-4", "Ap 13:1-18"]
  },
  "Apocalipse": {
    def: "Palavra grega que significa 'revelação'. Último livro da Bíblia, escrito por João em Patmos. Revela eventos do fim dos tempos, o juízo de Deus, a queda de Babilônia e a nova Jerusalém.",
    refs: ["Ap 1:1", "Ap 1:9", "Ap 22:20"]
  },
  "Apóstolo": {
    def: "Do grego 'apostolos' — enviado. Os doze discípulos escolhidos por Jesus, mais Paulo (chamado separadamente). Foram testemunhas oculares da ressurreição e fundamentos da Igreja.",
    refs: ["Mt 10:2-4", "At 1:21-22", "1Co 15:9", "Ef 2:20"]
  },
  "Arcanjo": {
    def: "Anjo de categoria superior. A Bíblia menciona Miguel como arcanjo. Tradição cristã identifica também Gabriel. São líderes dos exércitos angelicais.",
    refs: ["Jd 9", "1Ts 4:16", "Dn 10:13", "Ap 12:7"]
  },
  "Arca da Aliança": {
    def: "Cofre sagrado de madeira de acácia revestido de ouro que continha as tábuas da Lei, o maná e a vara de Arão. Representava a presença de Deus entre Israel. Ficava no Santo dos Santos.",
    refs: ["Êx 25:10-22", "Hb 9:4", "1Rs 8:9", "Ap 11:19"]
  },
  "Arca de Noé": {
    def: "Embarcação construída por Noé por ordem de Deus para preservar sua família e representantes de cada espécie animal durante o dilúvio universal. Símbolo de salvação e fidelidade.",
    refs: ["Gn 6:14-22", "Gn 7:1", "1Pe 3:20", "Hb 11:7"]
  },
  "Arrependimento": {
    def: "Mudança radical de mente e direção — do pecado para Deus. Em grego 'metanoia'. Não é apenas sentir tristeza, mas uma transformação de vida. É condição para o perdão e a salvação.",
    refs: ["At 2:38", "Lc 15:7", "2Co 7:10", "At 3:19"]
  },
  "Ascensão": {
    def: "Subida de Jesus ao céu quarenta dias após a ressurreição, diante dos discípulos no Monte das Oliveiras. Marcou o fim de sua presença física na terra e o início de sua intercessão celestial.",
    refs: ["At 1:9-11", "Lc 24:51", "Mc 16:19", "Ef 4:10"]
  },
  "Assembleia": {
    def: "Reunião do povo de Deus para adoração, instrução e comunhão. No AT, o 'qahal' de Israel. No NT, a 'ekklesia' — a Igreja. Hb 10:25 instrui a não abandonar a reunião dos crentes.",
    refs: ["Hb 10:25", "At 2:42", "1Co 11:17-18", "Tg 2:2"]
  },
  "Ateísmo": {
    def: "Crença na inexistência de Deus. A Bíblia declara que a existência de Deus é evidente na criação. O Sl 14:1 diz que o insensato afirma no coração que não há Deus.",
    refs: ["Sl 14:1", "Rm 1:20", "Sl 19:1"]
  },
  "Avivamento": {
    def: "Renovação espiritual intensa dada por Deus, geralmente caracterizada por arrependimento profundo, conversões em massa, oração fervorosa e restauração da vida espiritual da Igreja.",
    refs: ["Sl 85:6", "Hc 3:2", "At 2:1-4", "2Cr 7:14"]
  },
  "Baal": {
    def: "Principal divindade cananeia, deus da fertilidade e da chuva. Israel foi frequentemente seduzido a adorar Baal. O profeta Elias confrontou 450 profetas de Baal no Monte Carmelo.",
    refs: ["1Rs 18:21-40", "Jz 2:11", "Os 2:8", "Jr 2:8"]
  },
  "Babilônia": {
    def: "Cidade e império da Mesopotâmia que destruiu Jerusalém e levou Israel ao cativeiro em 586 a.C. No Apocalipse, 'Babilônia' representa o sistema mundial corrupto e opositor a Deus.",
    refs: ["Dn 1:1", "Jr 50:1", "Ap 17:5", "Ap 18:2"]
  },
  "Baptismo": {
    def: "Veja Batismo.",
    refs: []
  },
  "Batismo": {
    def: "Rito de imersão em água que simboliza morte para o pecado e ressurreição para nova vida em Cristo. Jesus foi batizado por João e ordenou que todos os seus discípulos fossem batizados.",
    refs: ["Mt 3:16", "Mt 28:19", "Rm 6:3-4", "At 2:38"]
  },
  "Batismo do Espírito Santo": {
    def: "Experiência de ser cheio e revestido pelo Espírito Santo. Prometido por Jesus, ocorreu no Pentecostes. Capacita o crente para testemunhar e exercer dons espirituais.",
    refs: ["At 1:5", "At 2:4", "1Co 12:13", "Mt 3:11"]
  },
  "Bem-aventuranças": {
    def: "Pronunciamentos de bênção feitos por Jesus no Sermão do Monte (Mt 5:3-12). Descrevem o caráter e a atitude dos verdadeiros cidadãos do Reino de Deus.",
    refs: ["Mt 5:3-12", "Lc 6:20-23"]
  },
  "Bênção": {
    def: "Favor divino concedido a pessoas ou objetos. Pode ser material ou espiritual. No AT, pais abençoavam filhos. No NT, as bênçãos espirituais em Cristo são o foco principal.",
    refs: ["Nm 6:24-26", "Ef 1:3", "Gn 12:2", "Sl 128:1"]
  },
  "Bíblia": {
    def: "Do grego 'biblia' — livros. Coletânea de 66 livros escritos por cerca de 40 autores ao longo de ~1.600 anos, inspirados pelo Espírito Santo. Dividida em Antigo Testamento (39 livros) e Novo Testamento (27 livros).",
    refs: ["2Tm 3:16", "2Pe 1:21", "Hb 4:12", "Sl 119:105"]
  },
  "Blasfêmia": {
    def: "Insulto ou desrespeito a Deus, seu nome ou coisas sagradas. Jesus foi acusado de blasfêmia por afirmar ser o Filho de Deus. A blasfêmia contra o Espírito Santo é descrita como imperdonável.",
    refs: ["Mt 12:31-32", "Lv 24:16", "Mc 2:7", "Ap 13:6"]
  },
  "Caim": {
    def: "Primeiro filho de Adão e Eva, primeiro assassino da história. Matou seu irmão Abel por inveja após Deus aceitar a oferta de Abel e não a sua. Foi amaldiçoado e marcado por Deus.",
    refs: ["Gn 4:1-16", "1Jo 3:12", "Hb 11:4", "Jd 11"]
  },
  "Carne": {
    def: "Na teologia paulina, refere-se à natureza humana pecaminosa, não apenas ao corpo físico. É o princípio do eu-centrado que se opõe ao Espírito. Os crentes são chamados a viver segundo o Espírito.",
    refs: ["Rm 8:5-8", "Gl 5:19-21", "Jo 1:14", "Rm 7:18"]
  },
  "Cativeiro": {
    def: "Período em que Israel ficou exilado na Babilônia (606-536 a.C.) após a conquista de Nabucodonosor. Foi consequência da desobediência a Deus. Terminou com o decreto de Ciro.",
    refs: ["2Rs 25:1-21", "Jr 29:10", "Dn 1:1-6", "Ed 1:1-4"]
  },
  "Céu": {
    def: "Morada de Deus e dos anjos. No sentido escatológico, o estado final de bênção dos redimidos — a nova Jerusalém descrita em Ap 21-22. Lugar de comunhão perfeita com Deus para sempre.",
    refs: ["Jo 14:2-3", "Ap 21:1-4", "Fp 3:20", "2Co 5:1"]
  },
  "Circuncisão": {
    def: "Rito de remoção do prepúcio, sinal da aliança de Deus com Abraão e seus descendentes. No NT, Paulo ensina que a verdadeira circuncisão é a do coração, pela fé em Cristo.",
    refs: ["Gn 17:10-11", "Rm 2:28-29", "Fl 3:3", "Cl 2:11"]
  },
  "Concílio de Jerusalém": {
    def: "Primeira grande assembleia da Igreja (c. 49 d.C.) que decidiu que os gentios não precisavam guardar a lei mosaica para ser salvos. Relatado em Atos 15.",
    refs: ["At 15:1-29"]
  },
  "Confissão": {
    def: "Reconhecimento e declaração dos próprios pecados diante de Deus ou da comunidade. Condição para o perdão. Também significa declaração pública da fé em Cristo como Senhor e Salvador.",
    refs: ["1Jo 1:9", "Tg 5:16", "Rm 10:9-10", "Sl 32:5"]
  },
  "Consagração": {
    def: "Ato de separar e dedicar pessoas ou objetos ao serviço de Deus. Sacerdotes, nazireus e templo eram consagrados. No NT, todos os crentes são chamados a viver consagrados.",
    refs: ["Êx 28:41", "Rm 12:1", "1Pe 2:9", "Lv 8:12"]
  },
  "Conversão": {
    def: "Mudança radical de vida pela fé em Cristo — voltar-se do pecado para Deus. Envolve arrependimento, fé e nova nascença. É obra do Espírito Santo no coração humano.",
    refs: ["At 3:19", "1Ts 1:9", "Jo 3:3-7", "2Co 5:17"]
  },
  "Coração": {
    def: "Na linguagem bíblica, o centro da personalidade humana — sede da vontade, emoções, inteligência e espiritualidade. O coração é decepcionoso (Jr 17:9) mas pode ser transformado por Deus.",
    refs: ["Jr 17:9", "Pv 4:23", "Mt 22:37", "Ez 36:26"]
  },
  "Criação": {
    def: "Ato de Deus pelo qual trouxe o universo à existência do nada (ex nihilo). Descrita em Gn 1-2. Revela o poder, sabedoria e bondade de Deus. Cristo participou da criação como Palavra de Deus.",
    refs: ["Gn 1:1", "Jo 1:3", "Cl 1:16", "Hb 11:3"]
  },
  "Cruz": {
    def: "Instrumento de execução romana no qual Jesus foi crucificado. No NT, representa o sacrifício expiatório de Cristo, o poder do evangelho e o chamado ao discipulado sacrificial.",
    refs: ["1Co 1:18", "Gl 6:14", "Cl 2:14", "Mt 16:24"]
  },
  "Cura": {
    def: "Restauração da saúde física, emocional ou espiritual. Jesus realizou muitas curas como sinal do Reino de Deus. A cura é listada como dom do Espírito Santo e é praticada pela Igreja.",
    refs: ["Mt 4:23", "Tg 5:14-15", "1Co 12:9", "Is 53:5"]
  },
  "Davi": {
    def: "Segundo rei de Israel, chamado 'homem segundo o coração de Deus'. Autor de muitos Salmos. Deus fez uma aliança eterna com sua linhagem, cumprida em Jesus, o Filho de Davi.",
    refs: ["1Sm 13:14", "2Sm 7:12-16", "Mt 1:1", "Lc 1:32"]
  },
  "Demônio": {
    def: "Espírito maligno a serviço de Satanás. Também chamado de diabo, espírito imundo ou maligno. Jesus expulsou demônios, demonstrando autoridade sobre os poderes das trevas.",
    refs: ["Mc 1:34", "Ef 6:12", "Tg 2:19", "Lc 10:17-18"]
  },
  "Diabo": {
    def: "Nome do adversário de Deus, também chamado Satanás, Lúcifer, Serpente Antiga. Era um anjo que se rebelou. É o acusador dos crentes, o enganador e o governante deste século.",
    refs: ["Is 14:12-15", "Jo 8:44", "1Pe 5:8", "Ap 12:9"]
  },
  "Dízimo": {
    def: "Décima parte da renda ou produção oferecida a Deus. Praticado antes da lei (Abraão com Melquisedeque), estabelecido na lei mosaica. No NT, o princípio da generosidade é ampliado.",
    refs: ["Gn 14:20", "Ml 3:10", "Mt 23:23", "2Co 9:7"]
  },
  "Dons Espirituais": {
    def: "Capacidades sobrenaturais dadas pelo Espírito Santo a cada crente para edificação do corpo de Cristo. Incluem profecia, línguas, curas, fé, administração, ensino, entre outros.",
    refs: ["1Co 12:4-11", "Rm 12:6-8", "Ef 4:11", "1Pe 4:10"]
  },
  "Éden": {
    def: "Jardim criado por Deus onde viveram Adão e Eva antes da queda. Palavra hebraica que significa 'deleite' ou 'prazer'. Localização exata desconhecida, mas associada à região da Mesopotâmia.",
    refs: ["Gn 2:8-15", "Gn 3:23-24", "Ez 28:13"]
  },
  "Egito": {
    def: "Grande nação do nordeste africano que escravizou Israel por 430 anos. Palco do êxodo liderado por Moisés. No NT, é símbolo do mundo e da escravidão ao pecado.",
    refs: ["Êx 12:40", "Êx 14:30", "Os 11:1", "Mt 2:13-15"]
  },
  "Eleição": {
    def: "Doutrina do soberano propósito de Deus em escolher pessoas para salvação e serviço. Israel foi eleito como povo especial. No NT, os crentes são eleitos em Cristo antes da fundação do mundo.",
    refs: ["Ef 1:4", "Rm 8:29-30", "Dt 7:6", "Jo 15:16"]
  },
  "Elias": {
    def: "Grande profeta de Israel no reino do norte durante o reinado de Acabe (séc. IX a.C.). Desafiou Jezabel e os profetas de Baal. Foi arrebatado ao céu num carro de fogo. Representa os profetas no NT.",
    refs: ["1Rs 17:1", "1Rs 18:36-40", "2Rs 2:11", "Ml 4:5-6"]
  },
  "Encarnação": {
    def: "O ato pelo qual o eterno Filho de Deus assumiu a natureza humana na pessoa de Jesus Cristo, nascendo de Maria virgem. Ele é plenamente divino e plenamente humano — sem confusão ou divisão.",
    refs: ["Jo 1:14", "Fp 2:5-8", "1Tm 3:16", "Hb 2:14"]
  },
  "Espírito Santo": {
    def: "Terceira pessoa da Trindade, plenamente Deus. Agiu na criação, inspirou os profetas, habitou em Jesus e foi derramado no Pentecostes. Convence, regenera, santifica e habita nos crentes.",
    refs: ["Jo 14:16-17", "At 2:1-4", "Rm 8:9", "1Co 3:16"]
  },
  "Eternidade": {
    def: "Existência sem início nem fim. Atributo exclusivo de Deus. Os seres humanos foram criados com almas eternas, com destino permanente — seja em comunhão com Deus ou separados d'Ele.",
    refs: ["Sl 90:2", "Jo 3:16", "Mt 25:46", "Ap 22:5"]
  },
  "Evangelho": {
    def: "Do grego 'euangelion' — boa notícia. A mensagem de salvação em Jesus Cristo: que morreu pelos nossos pecados, foi sepultado e ressuscitou ao terceiro dia. É o poder de Deus para salvação.",
    refs: ["1Co 15:1-4", "Rm 1:16", "Mc 1:1", "Gl 1:11-12"]
  },
  "Eva": {
    def: "Primeira mulher, criada por Deus da costela de Adão. Seu nome significa 'vida' ou 'mãe dos viventes'. Foi enganada pela serpente e comeu do fruto proibido, envolvendo Adão na queda.",
    refs: ["Gn 2:21-23", "Gn 3:1-6", "1Tm 2:13-14", "2Co 11:3"]
  },
  "Expiação": {
    def: "Cobertura ou remoção do pecado através de sacrifício. No AT, o Dia da Expiação (Yom Kipur) trazia perdão anual. No NT, Jesus é o sacrifício definitivo que remove o pecado completamente.",
    refs: ["Lv 16:1-34", "Hb 9:26", "Rm 3:25", "1Jo 2:2"]
  },
  "Fé": {
    def: "Confiança completa em Deus e em suas promessas. Hb 11:1 define como 'certeza de coisas que se esperam e convicção de coisas que não se veem'. É o meio pelo qual somos salvos.",
    refs: ["Hb 11:1", "Ef 2:8-9", "Rm 10:17", "Gl 2:20"]
  },
  "Fariseus": {
    def: "Grupo religioso judeu que seguia estritamente a lei oral e escrita. Eram respeitados pelo povo mas criticados por Jesus por sua hipocrisia e legalismo. Paulo foi fariseu antes de sua conversão.",
    refs: ["Mt 23:13-28", "Fp 3:5", "Lc 18:11-12", "Jo 7:48"]
  },
  "Filho de Deus": {
    def: "Título de Jesus Cristo que aponta para sua natureza divina e relação especial com o Pai. No AT, também aplicado a anjos e Israel. Em sentido pleno, refere-se à segunda pessoa da Trindade.",
    refs: ["Jo 1:18", "Mt 16:16", "Hb 1:2", "Rm 1:4"]
  },
  "Filho do Homem": {
    def: "Título preferido de Jesus para si mesmo. Vem de Dn 7:13, onde é figura celestial que recebe domínio eterno. Expressa tanto a humanidade de Jesus quanto sua glória divina e papel escatológico.",
    refs: ["Dn 7:13-14", "Mt 8:20", "Mt 26:64", "Jo 3:13"]
  },
  "Fogo do Inferno": {
    def: "Veja Inferno / Geena.",
    refs: []
  },
  "Fortaleza": {
    def: "Refúgio e proteção divina. Deus é frequentemente descrito como fortaleza do fiel nos Salmos. Também refere-se à força dada pelo Espírito para resistir ao mal e perseverar na fé.",
    refs: ["Sl 18:2", "Sl 46:1", "Ef 6:10", "Fp 4:13"]
  },
  "Gênesis": {
    def: "Primeiro livro da Bíblia, escrito por Moisés. Narração das origens — do universo, da humanidade, do pecado, da redenção e das nações. Vai da criação até a morte de José no Egito.",
    refs: ["Gn 1:1", "Gn 50:26"]
  },
  "Gentios": {
    def: "Povos que não são judeus — as nações. No AT, eram excluídos das promessas da aliança. No NT, o evangelho se expande aos gentios, e todos se tornam um em Cristo.",
    refs: ["Rm 1:16", "Ef 2:11-12", "Gl 3:28", "At 10:45"]
  },
  "Glória": {
    def: "Manifestação visível da presença e majestade divinas. No AT, a Shekinah era a glória de Deus que habitava no tabernáculo e templo. Cristo é o resplendor da glória de Deus (Hb 1:3).",
    refs: ["Hb 1:3", "Jo 1:14", "Rm 8:18", "2Co 3:18"]
  },
  "Graça": {
    def: "Favor imerecido de Deus — 'o amor de Deus em ação por quem não o merece'. Fundamento da salvação cristã. Somos salvos pela graça, mediante a fé, não por obras.",
    refs: ["Ef 2:8-9", "Rm 5:1-2", "Tt 2:11", "1Pe 5:12"]
  },
  "Idolatria": {
    def: "Adoração de qualquer coisa ou pessoa que não seja o único Deus verdadeiro. Inclui imagens físicas, mas também apego a riqueza, prazer, poder ou qualquer coisa acima de Deus.",
    refs: ["Êx 20:3-5", "Cl 3:5", "1Jo 5:21", "Ez 14:3"]
  },
  "Igreja": {
    def: "Do grego 'ekklesia' — assembleia dos chamados. O corpo de Cristo, composto por todos os que creram verdadeiramente. Não é um edifício, mas o povo redimido por Cristo.",
    refs: ["Mt 16:18", "Ef 1:22-23", "1Co 12:27", "At 2:47"]
  },
  "Imagem de Deus": {
    def: "O ser humano foi criado à imagem ('tselem') e semelhança ('demut') de Deus. Inclui racionalidade, moralidade, relacionamento, criatividade e domínio. A queda distorceu, mas não destruiu essa imagem.",
    refs: ["Gn 1:26-27", "Cl 3:10", "Ef 4:24", "Tg 3:9"]
  },
  "Inferno": {
    def: "Estado ou lugar de separação eterna de Deus. 'Geena' em grego — originalmente vale de Hinom, onde Israel sacrificava filhos a Moloque. Jesus usou como símbolo do juízo eterno.",
    refs: ["Mt 10:28", "Ap 20:14-15", "Mt 25:41", "2Ts 1:9"]
  },
  "Inspiração": {
    def: "Processo pelo qual Deus guiou os autores bíblicos a escrever exatamente o que Ele queria, usando sua personalidade e estilo. 2Tm 3:16 — 'toda a Escritura é inspirada por Deus'.",
    refs: ["2Tm 3:16", "2Pe 1:21", "1Co 2:13", "Jo 10:35"]
  },
  "Intercessão": {
    def: "Oração em favor de outros. Cristo intercede eternamente pelos crentes à direita do Pai. O Espírito Santo intercede por nós com gemidos inexprimíveis.",
    refs: ["Hb 7:25", "Rm 8:26-27", "1Tm 2:1", "Js 1:5"]
  },
  "Isaac": {
    def: "Filho de Abraão e Sara, nascido miraculosamente quando eram velhos. Seu nome significa 'riso'. Quase foi sacrificado por Abraão no Monte Moriá — prefiguração do sacrifício de Cristo.",
    refs: ["Gn 21:1-7", "Gn 22:1-14", "Rm 9:7", "Hb 11:17-19"]
  },
  "Israel": {
    def: "Nome dado por Deus a Jacó após sua luta com o anjo. Também nome do povo descendente de Jacó, e do reino do norte após a divisão. No NT, pode incluir o Israel espiritual — os crentes.",
    refs: ["Gn 32:28", "Rm 9:6", "Gl 6:16", "Rm 11:26"]
  },
  "Jacó": {
    def: "Filho de Isaac e Rebeca, neto de Abraão. Seu nome foi mudado para Israel. Teve 12 filhos — ancestrais das 12 tribos de Israel. Recebeu as promessas da aliança abraâmica.",
    refs: ["Gn 25:26", "Gn 32:28", "Gn 35:22-26", "Hb 11:21"]
  },
  "Jeová": {
    def: "Transliteração do nome divino YHWH (Tetragrama). Significa 'Eu Sou o que Sou' — o Deus que existe por si mesmo, eterno e imutável. É o nome pessoal de Deus revelado a Moisés.",
    refs: ["Êx 3:14-15", "Sl 83:18", "Is 42:8"]
  },
  "Jeremias": {
    def: "Profeta judeu do século VII-VI a.C., chamado de 'profeta das lágrimas'. Ministrou antes e durante a queda de Jerusalém. Profetizou a nova aliança que Deus faria com seu povo.",
    refs: ["Jr 1:5", "Jr 31:31-33", "Jr 20:9", "Lm 1:1"]
  },
  "Jerusalém": {
    def: "Cidade santa de Israel, capital do reino davídico. Local do templo, da crucificação e ressurreição de Cristo. No NT, a 'nova Jerusalém' representa o estado final dos redimidos com Deus.",
    refs: ["2Sm 5:7", "Mt 23:37", "Lc 19:41-44", "Ap 21:2"]
  },
  "Jesus Cristo": {
    def: "O Filho eterno de Deus que se fez homem, nasceu de Maria virgem, viveu sem pecado, morreu na cruz pelos pecados da humanidade, ressuscitou ao terceiro dia e ascendeu ao céu. 'Jesus' = Salvador; 'Cristo' = Ungido.",
    refs: ["Jo 1:1-14", "Fp 2:5-11", "1Co 15:3-4", "At 4:12"]
  },
  "João Batista": {
    def: "Profeta que preparou o caminho para Jesus, pregando arrependimento e batizando. Filho de Zacarias e Isabel, parente de Jesus. Identificado como o Elias que havia de vir. Foi decapitado por Herodes.",
    refs: ["Lc 1:13-17", "Mt 3:1-3", "Jo 1:29", "Mt 14:10"]
  },
  "Jonas": {
    def: "Profeta enviado por Deus a Nínive que fugiu para Társis. Foi engolido por um grande peixe e permaneceu três dias nas suas entranhas — sinal que Jesus usou para prefigurar sua morte e ressurreição.",
    refs: ["Jn 1:1-3", "Jn 2:10", "Mt 12:40", "Jn 3:5"]
  },
  "José": {
    def: "Filho favorito de Jacó, vendido como escravo por seus irmãos no Egito. Tornou-se segundo no comando do Egito e preservou Israel durante a fome. Sua vida prefigura a de Cristo.",
    refs: ["Gn 37:3-28", "Gn 41:39-44", "Gn 50:20", "Sl 105:17"]
  },
  "Josué": {
    def: "Sucessor de Moisés que liderou Israel na conquista de Canaã. Seu nome em hebraico (Yehoshua) é o mesmo que Jesus em grego. Dividiu as águas do Jordão e conduziu Israel à terra prometida.",
    refs: ["Js 1:1-9", "Js 3:14-17", "At 7:45", "Hb 4:8"]
  },
  "Juízo Final": {
    def: "Julgamento de toda a humanidade por Deus no fim dos tempos. Os mortos serão ressuscitados e julgados segundo as suas obras. Os salvos herdarão a vida eterna; os perdidos, a morte segunda.",
    refs: ["Ap 20:11-15", "Mt 25:31-46", "Jo 5:28-29", "2Co 5:10"]
  },
  "Justiça": {
    def: "Atributo de Deus — sua retidão perfeita e conformidade com seus próprios padrões. No NT, a 'justificação' é o ato pelo qual Deus declara o pecador justo com base na justiça de Cristo imputada pela fé.",
    refs: ["Rm 3:21-26", "2Co 5:21", "Rm 1:17", "Sl 11:7"]
  },
  "Justificação": {
    def: "Ato judicial de Deus pelo qual declara o pecador justo — não pelo mérito humano, mas pela justiça de Cristo imputada mediante a fé. É diferente de santificação (processo de ser santo).",
    refs: ["Rm 3:28", "Rm 5:1", "Gl 2:16", "Rm 4:5"]
  },
  "Lei": {
    def: "Instrução divina. No AT, refere-se primariamente à Torah (os cinco livros de Moisés). Paulo distingue lei da graça — a lei revela o pecado mas não salva. Cristo cumpriu a lei plenamente.",
    refs: ["Rm 3:20", "Mt 5:17", "Gl 3:24", "Jo 1:17"]
  },
  "Levita": {
    def: "Membro da tribo de Levi, designada para o serviço do tabernáculo e templo. Os sacerdotes vinham da família de Aarão dentro da tribo de Levi. Os levitas assistiam os sacerdotes no culto.",
    refs: ["Nm 1:50", "Dt 10:8", "1Rs 8:4", "Lc 10:32"]
  },
  "Livro da Vida": {
    def: "Registro celestial dos que pertencem a Deus e herdarão a vida eterna. No Apocalipse, aqueles cujos nomes não estão escritos nele são lançados no lago de fogo.",
    refs: ["Ap 20:12-15", "Ap 21:27", "Fp 4:3", "Lc 10:20"]
  },
  "Louvor": {
    def: "Expressão de admiração e adoração a Deus por quem Ele é. Distinto de ação de graças (pelo que fez). Os Salmos são o principal livro de louvor do AT. Deus habita nos louvores de seu povo.",
    refs: ["Sl 22:3", "Sl 150:1-6", "Hb 13:15", "Ef 5:19"]
  },
  "Maranata": {
    def: "Palavra aramaica que significa 'Senhor, vem!' ou 'O Senhor vem'. Expressão de esperança no retorno de Cristo, usada pela Igreja primitiva. Aparece em 1Co 16:22 e Ap 22:20.",
    refs: ["1Co 16:22", "Ap 22:20", "Fp 4:5"]
  },
  "Maria": {
    def: "Mãe de Jesus, escolhida por Deus para ser a virgem pela qual o Filho eterno entraria no mundo. Exemplo de fé e obediência. Presente na crucificação e no cenáculo no Pentecostes.",
    refs: ["Lc 1:26-38", "Jo 19:25-27", "At 1:14", "Gl 4:4"]
  },
  "Melquisedeque": {
    def: "Rei de Salém e sacerdote do Deus Altíssimo, que abençoou Abraão e recebeu seus dízimos. Prefigura o sacerdócio eterno de Cristo — sem início nem fim registrados.",
    refs: ["Gn 14:18-20", "Sl 110:4", "Hb 5:6", "Hb 7:1-17"]
  },
  "Messias": {
    def: "Do hebraico 'mashiach' — ungido. Equivale ao grego 'Christos'. Esperança de Israel por um rei-libertador prometido. Jesus é o Messias, cumprindo todas as profecias messiânicas.",
    refs: ["Jo 4:25-26", "Mt 2:4", "Dn 9:25-26", "At 2:36"]
  },
  "Milagre": {
    def: "Intervenção sobrenatural de Deus que transcende as leis naturais. Servem para confirmar a mensagem e o mensageiro divino. Jesus realizou inúmeros milagres como sinais do Reino de Deus.",
    refs: ["Jo 2:11", "At 2:22", "Hb 2:4", "Jo 20:30-31"]
  },
  "Ministério": {
    def: "Serviço a Deus e às pessoas. No NT, todo crente tem um ministério. Os dons espirituais equipam para o ministério. Cristo veio para servir, não para ser servido.",
    refs: ["Mc 10:45", "Ef 4:12", "1Pe 4:10", "2Co 5:18"]
  },
  "Missão": {
    def: "Propósito de Deus de resgatar a humanidade perdida e reconciliá-la consigo. Culmina na Grande Comissão — anunciar o evangelho a todas as nações.",
    refs: ["Mt 28:18-20", "Jo 20:21", "At 1:8", "Rm 10:14-15"]
  },
  "Moisés": {
    def: "Maior profeta do AT, libertador de Israel do Egito, mediador da Lei. Deus lhe falou face a face. Conduziu Israel pelo deserto por 40 anos. Prefigura Cristo como profeta, sacerdote e pastor.",
    refs: ["Êx 3:10", "Dt 18:15", "Hb 3:3-5", "Jo 1:17"]
  },
  "Nazareno": {
    def: "Habitante de Nazaré, cidade da Galileia. Título dado a Jesus (Jesus de Nazaré). Também refere-se a quem fazia o voto de nazireu — separado ao Senhor, abstendo-se de vinho e cortando o cabelo.",
    refs: ["Mt 2:23", "Mt 26:71", "Nm 6:2-21", "Jz 13:5"]
  },
  "Noé": {
    def: "Homem justo que, por fé, construiu a arca conforme instrução de Deus, salvando sua família do dilúvio. Após o dilúvio, Deus fez uma aliança com ele, usando o arco-íris como sinal.",
    refs: ["Gn 6:9", "Hb 11:7", "Gn 9:13-17", "2Pe 2:5"]
  },
  "Nova Criação": {
    def: "O novo estado do crente em Cristo — 'Se alguém está em Cristo, é nova criatura' (2Co 5:17). Também refere-se à renovação escatológica de toda a criação — novos céus e nova terra.",
    refs: ["2Co 5:17", "Gl 6:15", "Ap 21:1", "Rm 8:19-22"]
  },
  "Onipotência": {
    def: "Atributo divino — Deus é todo-poderoso, capaz de fazer tudo que é compatível com sua natureza. Não pode mentir, pecar ou agir contraditoriamente, pois isso seria fraqueza, não força.",
    refs: ["Ap 19:6", "Jr 32:27", "Mt 19:26", "Lc 1:37"]
  },
  "Onipresença": {
    def: "Atributo divino — Deus está presente em todo lugar ao mesmo tempo. Não está confinado a nenhum lugar específico, mas nenhum lugar está fora de sua presença.",
    refs: ["Sl 139:7-10", "Jr 23:24", "At 17:27-28", "1Rs 8:27"]
  },
  "Onisciência": {
    def: "Atributo divino — Deus conhece todas as coisas: passadas, presentes e futuras; reais e possíveis; externas e internas. Conhece o coração humano e sabe o que pediremos antes mesmo de pedir.",
    refs: ["Sl 139:1-6", "1Jo 3:20", "Is 46:10", "Mt 6:8"]
  },
  "Oração": {
    def: "Comunicação com Deus — pode incluir louvor, ação de graças, confissão, intercessão e petição. Jesus ensinou o Pai Nosso como modelo. A oração persistente é encorajada.",
    refs: ["Mt 6:9-13", "1Ts 5:17", "Fp 4:6-7", "Lc 18:1"]
  },
  "Pacto": {
    def: "Veja Aliança.",
    refs: []
  },
  "Paraíso": {
    def: "Palavra de origem persa que significa 'jardim cercado'. No NT, refere-se ao estado dos justos após a morte — Jesus prometeu ao ladrão arrependido 'hoje estarás comigo no paraíso'. No Ap, lugar de Deus.",
    refs: ["Lc 23:43", "2Co 12:4", "Ap 2:7"]
  },
  "Paulo": {
    def: "Apóstolo dos gentios, originalmente chamado Saulo de Tarso. Perseguidor da Igreja que encontrou Cristo ressurreto no caminho de Damasco. Autor de 13 epístolas do NT. Mártir em Roma.",
    refs: ["At 9:1-19", "Gl 1:13-16", "Fp 3:4-14", "2Tm 4:7"]
  },
  "Pecado": {
    def: "Transgressão da lei de Deus, desvio de seu padrão perfeito. 'Pecar' em grego (hamartano) significa 'errar o alvo'. O pecado separou o ser humano de Deus. Cristo veio para tirar o pecado do mundo.",
    refs: ["Rm 3:23", "1Jo 3:4", "Is 59:2", "Jo 1:29"]
  },
  "Pecado Original": {
    def: "O pecado de Adão no Éden que introduziu o pecado na raça humana. Desde Adão, toda a humanidade nasce com uma natureza pecaminosa e sob condenação.",
    refs: ["Rm 5:12-19", "Sl 51:5", "1Co 15:22", "Ef 2:1-3"]
  },
  "Pedro": {
    def: "Apóstolo, originalmente chamado Simão. Pescador de Betsaida, liderança entre os doze. Negou Jesus três vezes mas foi restaurado. Pregou no Pentecostes. Autor de duas epístolas.",
    refs: ["Mt 16:18", "Jo 21:15-17", "At 2:14-36", "1Pe 1:1"]
  },
  "Pentecostes": {
    def: "Festa judaica 50 dias após a Páscoa. No NT, o dia em que o Espírito Santo foi derramado sobre os 120 discípulos em Jerusalém — nascimento da Igreja. Cerca de 3.000 pessoas foram convertidas.",
    refs: ["At 2:1-41", "Lv 23:15-16", "Jo 14:16-17"]
  },
  "Perdão": {
    def: "Cancelamento da dívida do pecado — Deus não imputa mais as transgressões ao pecador arrependido. Baseado no sacrifício de Cristo. Os crentes também são chamados a perdoar uns aos outros.",
    refs: ["Ef 1:7", "Cl 2:13", "1Jo 1:9", "Mt 6:12-15"]
  },
  "Perfeição": {
    def: "Maturidade, integridade, completude. No AT, 'tamim' — sem mancha. No NT, 'teleios' — maduro, completo. Deus é absolutamente perfeito. Os crentes crescem em perfeição/maturidade.",
    refs: ["Mt 5:48", "Hb 6:1", "Fp 3:12-15", "Cl 1:28"]
  },
  "Perseverança": {
    def: "Continuidade firme na fé até o fim. Os crentes genuínos perseveram porque Deus os sustenta. 'O que perseverar até o fim será salvo' (Mt 24:13). É dom e responsabilidade do crente.",
    refs: ["Mt 24:13", "Jo 10:28-29", "Fp 1:6", "Hb 10:36"]
  },
  "Pilatos": {
    def: "Pôncio Pilatos, governador romano da Judeia (26-36 d.C.). Julgou Jesus e, embora declarasse sua inocência três vezes, o entregou à crucificação cedendo à pressão da multidão.",
    refs: ["Mt 27:11-26", "Jo 18:28-19:16", "1Tm 6:13"]
  },
  "Povo de Deus": {
    def: "Expressão que designa Israel no AT e a Igreja (judeus e gentios) no NT. São chamados a ser santos, sacerdotes reais e nação santa, testemunhando do Deus que os resgatou.",
    refs: ["1Pe 2:9-10", "Êx 19:5-6", "Tt 2:14", "Hb 4:9"]
  },
  "Predestinação": {
    def: "O propósito eterno de Deus de conformar os eleitos à imagem de Cristo e levá-los à glória. Não é predeterminação de tudo que acontece, mas do destino final dos que creem.",
    refs: ["Rm 8:29-30", "Ef 1:5-11", "At 4:28", "2Ts 2:13"]
  },
  "Profecia": {
    def: "Mensagem de Deus comunicada através de um profeta. Pode ser preditiva (anúncio antecipado) ou proclamatória (exortação, consolo, revelação). Don do Espírito para a edificação da Igreja.",
    refs: ["2Pe 1:20-21", "1Co 14:3", "Am 3:7", "At 2:17-18"]
  },
  "Profeta": {
    def: "Porta-voz de Deus — 'aquele que fala em lugar de outro'. Transmitia a mensagem divina ao povo. Os verdadeiros profetas eram testados pela fidelidade doutrinária e pelo cumprimento das profecias.",
    refs: ["Dt 18:21-22", "Am 3:7", "Jr 1:9", "1Pe 1:10-11"]
  },
  "Prometida (Terra)": {
    def: "Veja Terra Prometida.",
    refs: []
  },
  "Providência": {
    def: "Governo contínuo de Deus sobre toda a criação, sustentando e dirigindo todas as coisas para seus fins santos. Deus trabalha em tudo para o bem dos que o amam (Rm 8:28).",
    refs: ["Rm 8:28", "Mt 10:29-30", "Ef 1:11", "Gn 50:20"]
  },
  "Pureza": {
    def: "Estado de limpeza moral e espiritual diante de Deus. No AT, associada a rituais de purificação. No NT, pureza do coração, motivações e relacionamentos. 'Bem-aventurados os puros de coração.'",
    refs: ["Mt 5:8", "Sl 24:4", "1Jo 3:3", "Tg 4:8"]
  },
  "Queda": {
    def: "O evento descrito em Gn 3 quando Adão e Eva desobedeceram a Deus ao comer do fruto proibido. Resultou em morte espiritual, ruptura do relacionamento com Deus e entrada do pecado no mundo.",
    refs: ["Gn 3:1-24", "Rm 5:12", "1Co 15:21-22", "Rm 8:20-22"]
  },
  "Raptura": {
    def: "Do latim 'raptus' — arrebatamento. Evento escatológico descrito em 1Ts 4:17 quando os crentes vivos serão arrebatados para encontrar o Senhor no ar. Timing (antes, meio ou pós-tribulação) é debatido.",
    refs: ["1Ts 4:16-17", "1Co 15:51-52", "Jo 14:3"]
  },
  "Redenção": {
    def: "Libertação mediante pagamento de resgate. Cristo pagou o preço pelo nosso pecado com seu próprio sangue, nos libertando da escravidão ao pecado, à lei e à morte.",
    refs: ["Ef 1:7", "1Pe 1:18-19", "Gl 3:13", "Rm 3:24"]
  },
  "Regeneração": {
    def: "Novo nascimento — a obra do Espírito Santo que dá ao pecador nova vida, nova natureza e nova disposição em direção a Deus. Precede e acompanha a fé e o arrependimento.",
    refs: ["Jo 3:3-8", "Tt 3:5", "1Pe 1:23", "Ef 2:1-5"]
  },
  "Reino de Deus": {
    def: "O reinado soberano de Deus sobre toda a criação. Já presente onde Cristo reina nos corações, mas ainda não plenamente manifestado. Será consumado quando Cristo retornar em glória.",
    refs: ["Mc 1:15", "Lc 17:20-21", "Mt 6:10", "Ap 11:15"]
  },
  "Ressurreição": {
    def: "O ato de Deus levantando Jesus dos mortos ao terceiro dia. Base e garantia da fé cristã. Fundamento da esperança na ressurreição dos crentes. Sem a ressurreição, a fé é vã (1Co 15:14).",
    refs: ["1Co 15:3-4", "Rm 10:9", "Jo 11:25", "Fp 3:10-11"]
  },
  "Revelação": {
    def: "Comunicação de Deus ao ser humano sobre si mesmo e sua vontade. Revelação geral: criação e consciência. Revelação especial: Escrituras e Cristo. Cristo é a revelação plena de Deus.",
    refs: ["Rm 1:20", "Hb 1:1-2", "2Tm 3:16", "Jo 1:18"]
  },
  "Sacerdote": {
    def: "Mediador entre Deus e o povo — oferecia sacrifícios, intercedia e ensinava a Lei. No NT, Jesus é o sumo sacerdote supremo. Todos os crentes são sacerdotes reais (sacerdócio universal).",
    refs: ["Hb 4:14-16", "1Pe 2:9", "Hb 7:26-27", "Lv 1:9"]
  },
  "Sacrifício": {
    def: "Oferta a Deus como ato de adoração, expiação ou agradecimento. No AT, animais eram sacrificados pelo pecado. Cristo é o sacrifício perfeito e definitivo que encerra o sistema sacrificial.",
    refs: ["Hb 9:26", "Rm 12:1", "Ef 5:2", "1Co 5:7"]
  },
  "Salvação": {
    def: "Libertação completa do pecado, da morte e da ira de Deus, e restauração do relacionamento com Deus, obtida pela fé em Jesus Cristo. Envolve justificação, santificação e glorificação.",
    refs: ["At 4:12", "Ef 2:8-9", "Rm 10:9-10", "1Pe 1:9"]
  },
  "Santidade": {
    def: "Separação e distinção de Deus — absolutamente separado do pecado e dedicado ao bem. Deus é 'kadosh' (santo). Os crentes são chamados à santidade como reflexo do caráter divino.",
    refs: ["Is 6:3", "1Pe 1:15-16", "Hb 12:14", "Lv 11:44"]
  },
  "Santificação": {
    def: "O processo progressivo de ser transformado à semelhança de Cristo pelo Espírito Santo após a conversão. Distinto da justificação (posicional) — é o crescimento prático em santidade.",
    refs: ["1Ts 4:3", "Rm 6:19", "2Co 3:18", "Jo 17:17"]
  },
  "Satanás": {
    def: "Veja Diabo.",
    refs: []
  },
  "Segunda Vinda": {
    def: "Retorno visível, glorioso e pessoal de Jesus Cristo ao mundo. Evento principal da escatologia cristã. Vinculado ao juízo dos ímpios, à ressurreição dos mortos e ao estabelecimento do Reino eterno.",
    refs: ["At 1:11", "Mt 24:30", "Ap 1:7", "1Ts 4:16"]
  },
  "Sermão do Monte": {
    def: "O maior discurso de Jesus, registrado em Mt 5-7. Inclui as bem-aventuranças, o Pai Nosso, ensinamentos sobre oração, jejum, generosidade, ansiedade e discipulado. É a magna carta do Reino.",
    refs: ["Mt 5:1-3", "Mt 6:9-13", "Mt 7:24-27"]
  },
  "Sheol": {
    def: "Palavra hebraica para o lugar dos mortos. No AT, não é o inferno eterno — é o lugar onde todas as almas vão após a morte, bons e maus, para aguardar. Equivale ao grego 'Hades'.",
    refs: ["Gn 37:35", "Sl 16:10", "Is 14:9", "At 2:27"]
  },
  "Sião": {
    def: "Colina de Jerusalém onde Davi estabeleceu sua capital. Tornou-se sinônimo de Jerusalém e do povo de Deus. No NT, refere-se à Jerusalém celestial.",
    refs: ["2Sm 5:7", "Sl 2:6", "Hb 12:22", "Ap 14:1"]
  },
  "Sinagoga": {
    def: "Local de reunião, oração e estudo das Escrituras para judeus. Desenvolveu-se durante o exílio babilônico. Jesus ensinou nas sinagogas. Paulo costumava começar sua missão nas sinagogas.",
    refs: ["Lc 4:16", "At 13:5", "Mt 4:23", "Jo 6:59"]
  },
  "Soberania": {
    def: "Domínio supremo e absoluto de Deus sobre toda a criação, história e destinos humanos. Nada acontece fora do seu controle ou permissão. Base da confiança e adoração cristã.",
    refs: ["Sl 103:19", "Dn 4:35", "Ef 1:11", "Rm 9:20-21"]
  },
  "Sumo Sacerdote": {
    def: "Chefe dos sacerdotes de Israel. Único autorizado a entrar no Santo dos Santos no Dia da Expiação. No NT, Jesus é o eterno sumo sacerdote que se ofereceu a si mesmo em sacrifício.",
    refs: ["Lv 16:32", "Hb 4:14-15", "Hb 9:11-12", "Jo 11:49-51"]
  },
  "Tabernáculo": {
    def: "Santuário portátil construído por Israel no deserto conforme instrução de Deus. Representava a presença de Deus entre o povo. Dividido em átrio, lugar santo e santo dos santos.",
    refs: ["Êx 25:9", "Êx 40:34-35", "Hb 8:5", "Hb 9:1-10"]
  },
  "Tentação": {
    def: "Induzimento ao pecado. Pode vir do diabo, do mundo ou da própria natureza pecaminosa. Jesus foi tentado em tudo mas não pecou. Deus não tenta ninguém ao mal — provações testam, não seduzem.",
    refs: ["Mt 4:1-11", "Tg 1:13-14", "1Co 10:13", "Hb 4:15"]
  },
  "Templo": {
    def: "O templo construído por Salomão em Jerusalém (c. 960 a.C.) onde habitava a glória de Deus. Destruído por Nabucodonosor (586 a.C.) e por Roma (70 d.C.). No NT, o crente é templo do Espírito Santo.",
    refs: ["1Rs 6:1", "Jo 2:19-21", "1Co 3:16", "Ap 21:22"]
  },
  "Terra Prometida": {
    def: "Canaã, a terra prometida por Deus a Abraão e seus descendentes. Conquistada por Josué. Simboliza o descanso em Deus, prefigurando o descanso eterno dos crentes.",
    refs: ["Gn 12:7", "Js 1:3", "Hb 4:8-9", "Dt 34:4"]
  },
  "Testemunho": {
    def: "Declaração pessoal do que Deus fez na vida do crente. Os crentes são chamados a ser testemunhas de Cristo até os confins da terra. O Espírito Santo capacita para o testemunho.",
    refs: ["At 1:8", "Ap 12:11", "1Jo 1:1-3", "Jo 15:27"]
  },
  "Tribo": {
    def: "Subdivisão do povo de Israel baseada na descendência dos 12 filhos de Jacó. As tribos receberam territórios na Terra Prometida. A tribo de Levi era designada ao serviço do santuário.",
    refs: ["Gn 49:1-28", "Nm 1:4-16", "Ap 7:4-8", "Hb 7:14"]
  },
  "Trindade": {
    def: "Doutrina cristã de que Deus existe eternamente como três pessoas distintas — Pai, Filho e Espírito Santo — cada uma plenamente Deus, compartilhando a mesma essência divina. Um Deus, três pessoas.",
    refs: ["Mt 28:19", "2Co 13:14", "Jo 14:16-17", "Jo 10:30"]
  },
  "Ungido": {
    def: "Veja Messias / Cristo.",
    refs: []
  },
  "Unção": {
    def: "Derramamento de azeite como ato de consagração para sacerdotes, reis e profetas no AT. No NT, indica ação especial do Espírito Santo. Os crentes têm a unção do Santo (1Jo 2:20).",
    refs: ["1Jo 2:20", "Sl 23:5", "Is 61:1", "1Sm 16:13"]
  },
  "Verbo": {
    def: "Do grego 'Logos' — Palavra. João usa o termo em Jo 1:1 para designar o Filho eterno de Deus que preexistia antes da criação e por quem tudo foi feito. 'O Verbo se fez carne' (Jo 1:14).",
    refs: ["Jo 1:1", "Jo 1:14", "Ap 19:13", "1Jo 1:1"]
  },
  "Versículo": {
    def: "Subdivisão numerada de um capítulo bíblico. A divisão em versículos foi feita por Robert Estienne em 1551. As subdivisões em capítulos foram feitas por Estêvão Langton em c. 1227.",
    refs: []
  },
  "Vida Eterna": {
    def: "Não apenas duração infinita, mas qualidade de vida que começa na conversão — conhecer o único Deus verdadeiro e Jesus Cristo. É a herança dos crentes, contrasta com a 'morte segunda' dos perdidos.",
    refs: ["Jo 17:3", "Jo 3:16", "1Jo 5:11-12", "Rm 6:23"]
  },
  "Visão": {
    def: "Comunicação divina por imagens ou cenas sobrenaturais. Os profetas recebiam visões de Deus. Joel profetizou que no derramamento do Espírito jovens teriam visões.",
    refs: ["At 2:17", "Dn 7:1-14", "Ap 1:10-20", "Gn 46:2"]
  },
  "Voto": {
    def: "Promessa solene feita a Deus. Era voluntário, mas uma vez feito, obrigatório. Ana fez um voto e teve Samuel. Jesus alertou que é melhor não fazer voto do que fazer e não cumprir.",
    refs: ["Nm 30:2", "Ec 5:4-5", "1Sm 1:11", "Mt 5:33-37"]
  },
  "Yahweh": {
    def: "Veja Jeová.",
    refs: []
  },
  "Zacarias": {
    def: "1) Profeta pós-exílico, autor do livro de Zacarias — rico em visões messiânicas. 2) Sacerdote, pai de João Batista, que recebeu o anúncio do nascimento do filho pelo anjo Gabriel.",
    refs: ["Zc 1:1", "Lc 1:5-25", "Zc 9:9", "Mt 21:5"]
  },
};
