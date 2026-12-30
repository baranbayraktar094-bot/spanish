// Lesson data. One line per item: Spanish|English|say|note|example|example in English|id
// To add a lesson: add a unit, or add lines to a unit. Never change an existing line's Spanish (it is the item's id).
const UNITS=[
{id:'lessons',name:'First steps',part:'trip',lines:`
Hola|Hello|OH-la|The h is silent.|||hola
Buenos días|Good morning|BWEH-nos DEE-as||Buenos días, señora.|Good morning, madam.|buenos-dias
Buenas tardes|Good afternoon|BWEH-nas TAR-des|From about 2 pm until dark.|||buenas-tardes
Buenas noches|Good evening, good night|BWEH-nas NO-ches||||buenas-noches
¿Qué tal?|How's it going?|keh TAL|A short, friendly way to ask.|||que-tal
¿Cómo estás?|How are you?|KO-mo es-TAS||||como-estas
Muy bien, gracias|Very well, thanks|mwee BYEN, GRA-thyas||||muy-bien
¿Y tú?|And you?|ee TOO|Ask it back after you answer. Y = and, tú = you.|||y-tu
Gracias|Thank you|GRA-thyas|In Spain the c sounds like English th.|||gracias
De nada|You're welcome|deh NA-da|Word for word "of nothing", like "bir şey değil".|||de-nada
Chao|Bye|CHOW||||chao
Hasta luego|See you later|AS-ta LWEH-go|The h is silent.|||hasta-luego
Me llamo...|My name is...|meh YA-mo|ll sounds like y. Add your name.|Me llamo Ana.|My name is Ana.|me-llamo
¿Cómo te llamas?|What's your name?|KO-mo teh YA-mas|Cómo = how, te llamas = you call yourself.|||como-te-llamas
Mucho gusto|Nice to meet you|MOO-cho GOOS-to|Gusto = pleasure. Say it after they tell you their name.|||mucho-gusto
Igualmente|Likewise|ee-gwal-MEN-teh|The answer to "mucho gusto".|||igualmente
¿De dónde eres?|Where are you from?|deh DON-deh EH-res||||de-donde
Soy de Turquía|I'm from Turkey|soy deh tur-KEE-a|Soy = I am, de = from. Turkey is Turquía, not Türkiye.|||turquia
Soy de Estambul|I'm from Istanbul|soy deh es-tam-BOOL|Istanbul starts with "Es" in Spanish.|||estambul
¿A qué te dedicas?|What do you do for work?|a KEH teh deh-DEE-kas||||a-que
Trabajo en una empresa|I work for a company|tra-BA-kho en OO-na em-PREH-sa|j sounds like a throaty h.|||empresa
Trabajo en una oficina|I work in an office|tra-BA-kho en OO-na o-fee-THEE-na||||trabajo
Agua|Water|AH-gwa||Un vaso de agua, por favor.|A glass of water, please.|agua
Café|Coffee|ka-FEH||||cafe
Pan|Bread|pan||||pan
Leche|Milk|LEH-cheh||||leche
Té|Tea|teh||||te
Azúcar|Sugar|a-ZÚ-car|Not şeker or sukkar. Stress the middle. In Spain the z sounds like th: a-THOO-kar.|Sin azúcar, por favor.|No sugar, please.|azucar`},
{id:'polite',name:'Please, sorry, help me',part:'trip',lines:`
Por favor|Please|por fa-BOR|The v sounds like a soft b.
Muchas gracias|Thank you very much|MOO-chas GRA-thyas
Perdón|Sorry, excuse me|per-DON|To get past someone or say a quick sorry.
Disculpe|Excuse me (to get attention)|dees-KOOL-peh|Polite, for a waiter or a stranger.|Disculpe, ¿dónde está el metro?|Excuse me, where is the metro?
Lo siento|I'm sorry|lo SYEN-to|For a real apology.
Con permiso|Excuse me, coming through|kon per-MEE-so
Sí|Yes|see
No|No|no
Vale|OK|BA-leh|You'll hear this all the time in Spain.
Claro|Of course|KLA-ro
No entiendo|I don't understand|no en-TYEN-do
¿Habla inglés?|Do you speak English?|AH-bla een-GLES|Habla is the polite "you speak".
No hablo mucho español|I don't speak much Spanish|no AH-blo MOO-cho es-pa-NYOL
Más despacio, por favor|Slower, please|mas des-PA-thyo, por fa-BOR
¿Puede repetir?|Can you repeat that?|PWEH-deh reh-peh-TEER
¿Cómo se dice...?|How do you say...?|KO-mo seh DEE-theh|Point at something and ask.
Un poco|A little|oon PO-ko||Hablo un poco de español.|I speak a little Spanish.
Señor|Sir, Mr.|seh-NYOR|ñ sounds like ny.
Señora|Madam, Mrs.|seh-NYO-ra
Encantado|Delighted to meet you|en-kan-TA-do|A man says encantado, a woman encantada.
Adiós|Goodbye|a-DYOS`},
{id:'numbers',name:'Numbers and prices',part:'trip',lines:`
Cero|Zero|THEH-ro
Uno|One|OO-no
Dos|Two|dos
Tres|Three|tres
Cuatro|Four|KWA-tro
Cinco|Five|THEEN-ko
Seis|Six|says
Siete|Seven|SYEH-teh
Ocho|Eight|O-cho
Nueve|Nine|NWEH-beh
Diez|Ten|dyeth
Once|Eleven|ON-theh
Doce|Twelve|DO-theh
Quince|Fifteen|KEEN-theh
Veinte|Twenty|BAYN-teh
Treinta|Thirty|TRAYN-ta
Cuarenta|Forty|kwa-REN-ta
Cincuenta|Fifty|theen-KWEN-ta
Cien|One hundred|thyen
Mil|One thousand|meel
Un euro|One euro|oon EH-oo-ro
Cinco euros|Five euros|THEEN-ko EH-oo-ros
¿Cuánto cuesta?|How much does it cost?|KWAN-to KWES-ta||¿Cuánto cuesta este?|How much is this one?
¿Cuánto es?|How much is it? (the total)|KWAN-to es|Ask this when you're ready to pay.
Es muy caro|It's very expensive|es mwee KA-ro
Barato|Cheap|ba-RA-to
¿Puedo pagar con tarjeta?|Can I pay by card?|PWEH-do pa-GAR kon tar-KHEH-ta
En efectivo|In cash|en eh-fek-TEE-bo
El cambio|The change (money back)|el KAM-byo`},
{id:'travel',name:'Airport and getting around',part:'trip',lines:`
El aeropuerto|The airport|el a-eh-ro-PWER-to
El vuelo|The flight|el BWEH-lo
La maleta|The suitcase|la ma-LEH-ta
El pasaporte|The passport|el pa-sa-POR-teh
La puerta de embarque|The boarding gate|la PWER-ta deh em-BAR-keh
La salida|The exit, the departure|la sa-LEE-da
La llegada|The arrival|la yeh-GA-da
El taxi|The taxi|el TAK-see
Al hotel, por favor|To the hotel, please|al o-TEL, por fa-BOR|Show the address on your phone too.
Quiero ir a...|I want to go to...|KYEH-ro eer a||Quiero ir al centro.|I want to go to the centre.
El metro|The metro|el MEH-tro
La estación|The station|la es-ta-THYON
El tren|The train|el tren
El billete|The ticket|el bee-YEH-teh|In Spain a travel ticket is a billete.|Un billete para Madrid, por favor.|A ticket to Madrid, please.
De ida y vuelta|Return, round trip|deh EE-da ee BWEL-ta||Un billete de ida y vuelta.|A return ticket.
Solo ida|One way|SO-lo EE-da
El andén|The platform|el an-DEN
¿Este tren va a...?|Does this train go to...?|ES-teh tren ba a
La próxima parada|The next stop|la PROK-see-ma pa-RA-da
El autobús|The bus|el ow-to-BOOS
La parada|The stop|la pa-RA-da
¿Dónde está...?|Where is...?|DON-deh es-TA||¿Dónde está la estación?|Where is the station?
A la derecha|On the right|a la deh-REH-cha
A la izquierda|On the left|a la eeth-KYER-da
Todo recto|Straight ahead|TO-do REK-to
Cerca|Near|THER-ka
Lejos|Far|LEH-khos||¿Está lejos?|Is it far?
Aquí|Here|a-KEE
Allí|There|a-YEE
La calle|The street|la KA-yeh`},
{id:'hotel',name:'At the hotel',part:'trip',lines:`
Tengo una reserva|I have a booking|TEN-go OO-na reh-SER-ba
A nombre de...|In the name of...|a NOM-breh deh
La recepción|Reception|la reh-thep-THYON
La habitación|The room|la a-bee-ta-THYON|The h is silent.
La llave|The key|la YA-beh
Una noche|One night|OO-na NO-cheh
Dos noches|Two nights|dos NO-ches
El desayuno|Breakfast|el deh-sa-YOO-no
¿A qué hora es el desayuno?|What time is breakfast?|a keh O-ra es el deh-sa-YOO-no
La contraseña del wifi|The wifi password|la kon-tra-SEH-nya del WEE-fee
El ascensor|The lift|el as-then-SOR
El baño|The bathroom|el BA-nyo
La toalla|The towel|la to-A-ya
No funciona|It doesn't work|no foon-THYO-na||El aire acondicionado no funciona.|The air conditioning doesn't work.
¿Puedo dejar la maleta aquí?|Can I leave my suitcase here?|PWEH-do deh-KHAR la ma-LEH-ta a-KEE
¿A qué hora es la salida?|What time is check-out?|a keh O-ra es la sa-LEE-da`},
{id:'food',name:'Café and restaurant',part:'trip',lines:`
Una mesa para dos|A table for two|OO-na MEH-sa PA-ra dos
La carta|The menu|la KAR-ta|The list of dishes.
El menú del día|Set menu of the day|el meh-NOO del DEE-a|A good-value lunch, usually three courses.
Quisiera...|I would like...|kee-SYEH-ra|The polite way to order.|Quisiera un café, por favor.|I'd like a coffee, please.
Para mí...|For me...|PA-ra mee||Para mí, la ensalada.|For me, the salad.
Un café con leche|A coffee with milk|oon ka-FEH kon LEH-cheh
Un café solo|A black espresso|oon ka-FEH SO-lo
Un cortado|An espresso with a little milk|oon kor-TA-do
Una caña|A small draught beer|OO-na KA-nya
Un vino tinto|A red wine|oon BEE-no TEEN-to
Agua con gas|Sparkling water|AH-gwa kon gas
Agua sin gas|Still water|AH-gwa seen gas
El agua del grifo|Tap water|el AH-gwa del GREE-fo
Una taza de té|A cup of tea|OO-na TA-tha deh teh
El arroz|Rice|el a-RROTH
Las aceitunas|Olives|las a-thay-TOO-nas
El aceite de oliva|Olive oil|el a-THAY-teh deh o-LEE-ba
Un zumo de naranja|An orange juice|oon THOO-mo deh na-RAN-kha
Una tostada|A slice of toast|OO-na tos-TA-da|A classic Spanish breakfast.
Un bocadillo|A sandwich (in a baguette)|oon bo-ka-DEE-yo
Las tapas|Tapas, small dishes|las TA-pas
La tortilla|Spanish omelette|la tor-TEE-ya|Made with potato and egg.
El pollo|Chicken|el PO-yo
La carne|Meat|la KAR-neh
El pescado|Fish (to eat)|el pes-KA-do
La ensalada|Salad|la en-sa-LA-da
El postre|Dessert|el POS-treh
¿Qué me recomienda?|What do you recommend?|keh meh reh-ko-MYEN-da
Soy alérgico a...|I'm allergic to...|soy a-LER-khee-ko a|A woman says alérgica.|Soy alérgico a los frutos secos.|I'm allergic to nuts.
Sin...|Without...|seen||Sin cebolla, por favor.|Without onion, please.
Sin cerdo, por favor|No pork, please|seen THER-do, por fa-BOR
Soy vegetariano|I'm vegetarian|soy beh-kheh-ta-RYA-no
Otro, por favor|Another one, please|O-tro, por fa-BOR
Está muy rico|It's delicious|es-TA mwee REE-ko
La cuenta, por favor|The bill, please|la KWEN-ta, por fa-BOR
La propina|The tip|la pro-PEE-na
Para llevar|To take away|PA-ra yeh-BAR
¿Dónde están los servicios?|Where are the toilets?|DON-deh es-TAN los ser-BEE-thyos`},
{id:'shop',name:'Shopping',part:'trip',lines:`
La tienda|The shop|la TYEN-da
El supermercado|The supermarket|el soo-per-mer-KA-do
¿Tiene...?|Do you have...?|TYEH-neh||¿Tiene esto en azul?|Do you have this in blue?
Solo estoy mirando|I'm just looking|SO-lo es-TOY mee-RAN-do
Esto|This|ES-to
Eso|That|EH-so
¿Puedo probármelo?|Can I try it on?|PWEH-do pro-BAR-meh-lo
La talla|The size|la TA-ya
Más grande|Bigger|mas GRAN-deh
Más pequeño|Smaller|mas peh-KEH-nyo
Me lo llevo|I'll take it|meh lo YEH-bo
Una bolsa|A bag|OO-na BOL-sa|Shops in Spain often charge a little for bags.
El tique|The receipt|el TEE-keh
Abierto|Open|a-BYER-to
Cerrado|Closed|theh-RRA-do|Many small shops close for a few hours in the afternoon.
Las rebajas|The sales|las reh-BA-khas|The big winter sales start in early January.
Un regalo|A present|oon reh-GA-lo
¿A qué hora cierra?|What time do you close?|a keh O-ra THYEH-rra`},
{id:'time',name:'Time and days',part:'trip',lines:`
¿Qué hora es?|What time is it?|keh O-ra es
Es la una|It's one o'clock|es la OO-na
Son las dos|It's two o'clock|son las dos
Y media|Half past|ee MEH-dya||Son las tres y media.|It's half past three.
Y cuarto|Quarter past|ee KWAR-to
Menos cuarto|Quarter to|MEH-nos KWAR-to
¿A qué hora?|At what time?|a keh O-ra||¿A qué hora sale el tren?|What time does the train leave?
Hoy|Today|oy
Mañana|Tomorrow|ma-NYA-na|It also means morning.
Ayer|Yesterday|a-YER
Ahora|Now|a-O-ra
Más tarde|Later|mas TAR-deh
Por la mañana|In the morning|por la ma-NYA-na
Por la tarde|In the afternoon, early evening|por la TAR-deh
Por la noche|At night|por la NO-cheh
Lunes|Monday|LOO-nes
Martes|Tuesday|MAR-tes
Miércoles|Wednesday|MYER-ko-les
Jueves|Thursday|KHWEH-bes
Viernes|Friday|BYER-nes
Sábado|Saturday|SA-ba-do
Domingo|Sunday|do-MEEN-go
El fin de semana|The weekend|el feen deh seh-MA-na
Enero|January|eh-NEH-ro`},
{id:'help',name:'Emergencies and pharmacy',part:'trip',lines:`
¡Ayuda!|Help!|a-YOO-da
¿Puede ayudarme?|Can you help me?|PWEH-deh a-yoo-DAR-meh
Es urgente|It's urgent|es oor-KHEN-teh
El 112|112, the emergency number|el THYEN-to DO-theh|Works anywhere in Spain and the rest of Europe.
Necesito un médico|I need a doctor|neh-theh-SEE-to oon MEH-dee-ko
Llame a una ambulancia|Call an ambulance|YA-meh a OO-na am-boo-LAN-thya
La policía|The police|la po-lee-THEE-a
El hospital|The hospital|el os-pee-TAL|The h is silent.
La farmacia|The pharmacy|la far-MA-thya|Look for the green cross.
¿Dónde está la farmacia más cercana?|Where is the nearest pharmacy?|DON-deh es-TA la far-MA-thya mas ther-KA-na
Me duele la cabeza|I have a headache|meh DWEH-leh la ka-BEH-tha
Me duele el estómago|I have a stomach ache|meh DWEH-leh el es-TO-ma-go
Tengo fiebre|I have a fever|TEN-go FYEH-breh
Estoy enfermo|I'm ill|es-TOY en-FER-mo
Algo para el resfriado|Something for a cold|AL-go PA-ra el res-FRYA-do
Una tirita|A plaster|OO-na tee-REE-ta
He perdido mi pasaporte|I've lost my passport|eh per-DEE-do mee pa-sa-POR-teh
Me han robado|I've been robbed|meh an ro-BA-do`},
{id:'talk',name:'Small talk',part:'trip',lines:`
Es mi primera vez en España|It's my first time in Spain|es mee pree-MEH-ra beth en es-PA-nya
Estoy de vacaciones|I'm on holiday|es-TOY deh ba-ka-THYO-nes
Estoy aquí por trabajo|I'm here for work|es-TOY a-KEE por tra-BA-kho
Viajo con mi familia|I'm travelling with my family|BYA-kho kon mee fa-MEE-lya
¿Eres de aquí?|Are you from here?|EH-res deh a-KEE
Hablo turco e inglés|I speak Turkish and English|AH-blo TOOR-ko eh een-GLES|Y becomes e before a word that starts with i.
Estoy aprendiendo español|I'm learning Spanish|es-TOY a-pren-DYEN-do es-pa-NYOL
Me gusta mucho|I like it a lot|meh GOOS-ta MOO-cho||Me gusta mucho España.|I like Spain a lot.
¡Qué bonito!|How beautiful!|keh bo-NEE-to
¿Qué me recomienda visitar?|What do you recommend I visit?|keh meh reh-ko-MYEN-da bee-see-TAR
Hace calor|It's hot|A-theh ka-LOR
Hace frío|It's cold|A-theh FREE-o
Hace sol|It's sunny|A-theh sol
Llueve|It's raining|YWEH-beh
¡Qué bien!|Great! How nice!|keh BYEN
¡Salud!|Cheers!|sa-LOOD
¡Que aproveche!|Enjoy your meal!|keh a-pro-BEH-cheh
¡Buen viaje!|Have a good trip!|bwen BYA-kheh
Ojalá|I hope so|o-kha-LA|Say it when you hope something happens.|Ojalá haga sol mañana.|I hope it's sunny tomorrow.
Encantado de conocerte|Very nice to meet you|en-kan-TA-do deh ko-no-THER-teh`},
{id:'work',name:'Work small talk',part:'trip',lines:`
Trabajo en una empresa de exportación|I work at an export company|tra-BA-kho en OO-na em-PREH-sa deh eks-por-ta-THYON
Soy gerente|I'm a manager|soy kheh-REN-teh|The g sounds like a throaty h.
¿A qué se dedica su empresa?|What does your company do?|a keh seh deh-DEE-ka soo em-PREH-sa|Polite form, for business.
Mi empresa está en Turquía|My company is in Turkey|mee em-PREH-sa es-TA en tur-KEE-a
Vendemos a muchos países|We sell to many countries|ben-DEH-mos a MOO-chos pa-EE-ses
Estoy aquí por una feria|I'm here for a trade fair|es-TOY a-KEE por OO-na FEH-rya
Tengo una reunión|I have a meeting|TEN-go OO-na reh-oo-NYON||Tengo una reunión a las diez.|I have a meeting at ten.
El cliente|The client|el klee-EN-teh
El precio|The price|el PREH-thyo
El pedido|The order|el peh-DEE-do
La fábrica|The factory|la FA-bree-ka
¿Tiene una tarjeta?|Do you have a business card?|TYEH-neh OO-na tar-KHEH-ta
Aquí tiene mi tarjeta|Here is my card|a-KEE TYEH-neh mee tar-KHEH-ta
¿Hablamos en inglés?|Shall we speak English?|a-BLA-mos en een-GLES
Le envío un correo|I'll send you an email|leh en-BEE-o oon ko-RREH-o
Encantado de trabajar con usted|Pleased to work with you|en-kan-TA-do deh tra-ba-KHAR kon oos-TETH`},
{id:'ser',name:'Ser and estar (to be)',part:'after',tip:'Ser is for who or what someone is and where they are from. Estar is for where something is and how someone feels right now.',lines:`
Yo soy|I am (ser)|yo soy|Who or what you are.|Yo soy estudiante.|I am a student.
Tú eres|You are (ser)|too EH-res
Él es|He is (ser)|el es||Él es mi amigo.|He is my friend.
Ella es|She is (ser)|EH-ya es
Nosotros somos|We are (ser)|no-SO-tros SO-mos
Ellos son|They are (ser)|EH-yos son
Yo estoy|I am (estar)|yo es-TOY|Where you are, how you feel.|Estoy en el hotel.|I'm at the hotel.
Tú estás|You are (estar)|too es-TAS
Él está|He is (estar)|el es-TA
Nosotros estamos|We are (estar)|no-SO-tros es-TA-mos
Ellos están|They are (estar)|EH-yos es-TAN
Estoy bien|I'm fine|es-TOY byen
Estoy cansado|I'm tired|es-TOY kan-SA-do
Es grande|It's big|es GRAN-deh|Ser: what it is like.
Está cerrado|It's closed|es-TA theh-RRA-do|Estar: a state that can change.`},
{id:'tener',name:'Tener and ir (have, go)',part:'after',lines:`
Tengo|I have|TEN-go||Tengo una pregunta.|I have a question.
Tienes|You have|TYEH-nes
Tiene|He or she has, you have (polite)|TYEH-neh
Tenemos|We have|teh-NEH-mos
Tengo hambre|I'm hungry|TEN-go AM-breh|Spanish says "I have hunger".
Tengo sed|I'm thirsty|TEN-go seth
¿Cuántos años tienes?|How old are you?|KWAN-tos A-nyos TYEH-nes|Word for word "how many years do you have".
Tengo que...|I have to...|TEN-go keh||Tengo que trabajar.|I have to work.
Voy|I go|boy||Voy al hotel.|I'm going to the hotel.
Vas|You go|bas
Va|He or she goes|ba
Vamos|We go, let's go|BA-mos
Voy a...|I'm going to...|boy a|For plans.|Voy a comer.|I'm going to eat.`},
{id:'verbs',name:'Everyday verbs',part:'after',lines:`
Hablo|I speak|AH-blo|From hablar.|Hablo inglés.|I speak English.
Hablas|You speak|AH-blas
Como|I eat|KO-mo|From comer. Same letters as cómo (how), but no accent.
Bebo|I drink|BEH-bo
Vivo en...|I live in...|BEE-bo en||Vivo en Estambul.|I live in Istanbul.
Trabajo|I work|tra-BA-kho
Quiero|I want|KYEH-ro||Quiero un café.|I want a coffee.
Puedo|I can|PWEH-do||¿Puedo entrar?|Can I come in?
Necesito|I need|neh-theh-SEE-to
Busco|I'm looking for|BOOS-ko||Busco la estación.|I'm looking for the station.
Compro|I buy|KOM-pro
Pago|I pay|PA-go
Llego|I arrive|YEH-go
Salgo|I leave, I go out|SAL-go
Veo|I see|BEH-o
Hago|I do, I make|AH-go
Sé|I know (a fact)|seh||No sé.|I don't know.
Conozco|I know (a person or place)|ko-NOTH-ko
Me gusta|I like (one thing)|meh GOOS-ta||Me gusta el café.|I like coffee.
Me gustan|I like (more than one)|meh GOOS-tan||Me gustan las tapas.|I like tapas.`},
{id:'questions',name:'Question words',part:'after',lines:`
¿Qué?|What?|keh
¿Quién?|Who?|kyen
¿Dónde?|Where?|DON-deh
¿Cuándo?|When?|KWAN-do
¿Cómo?|How? Sorry, what?|KO-mo
¿Cuánto?|How much?|KWAN-to
¿Cuántos?|How many?|KWAN-tos
¿Por qué?|Why?|por KEH
Porque|Because|POR-keh|One word, no accent, for the answer.
¿Cuál?|Which?|kwal
¿Hay...?|Is there...?|ay|The h is silent.|¿Hay un banco cerca?|Is there a bank nearby?
Hay|There is, there are|ay`},
{id:'words',name:'Everyday words',part:'after',lines:`
La familia|Family|la fa-MEE-lya
El padre|Father|el PA-dreh
La madre|Mother|la MA-dreh
El hijo|Son|el EE-kho
La hija|Daughter|la EE-kha
El hermano|Brother|el er-MA-no
La hermana|Sister|la er-MA-na
La esposa|Wife|la es-PO-sa
El marido|Husband|el ma-REE-do
El amigo|Friend|el a-MEE-go
La casa|House, home|la KA-sa
El coche|Car|el KO-cheh
El trabajo|Work, job|el tra-BA-kho
El dinero|Money|el dee-NEH-ro
El teléfono|Phone|el teh-LEH-fo-no
El día|Day|el DEE-a
La semana|Week|la seh-MA-na
El año|Year|el A-nyo
La ciudad|City|la thyoo-DATH
El país|Country|el pa-EES
La playa|Beach|la PLA-ya
El mar|Sea|el mar
La gente|People|la KHEN-teh
Grande|Big|GRAN-deh
Pequeño|Small|peh-KEH-nyo
Bueno|Good|BWEH-no
Malo|Bad|MA-lo
Nuevo|New|NWEH-bo
Viejo|Old|BYEH-kho
Caliente|Hot (to touch)|ka-LYEN-teh
Frío|Cold|FREE-o
Rojo|Red|RO-kho
Azul|Blue|a-THOOL
Verde|Green|BER-deh
Negro|Black|NEH-gro
Blanco|White|BLAN-ko
Mucho|A lot|MOO-cho
Poco|A little, not much|PO-ko
También|Also|tam-BYEN
Pero|But|PEH-ro
Muy|Very|mwee
Siempre|Always|SYEM-preh
Nunca|Never|NOON-ka`}
];
const HARD=['turquia','azucar'];
// Cousin words: hints for a Turkish speaker (and Arabic where Spanish took the word from Arabic)
const COUSINS={
'Azúcar':'Cousin of Turkish şeker and Arabic sukkar. Spanish took it from Arabic as-sukkar.',
'Café':'Cousin of Turkish kahve and Arabic qahwa.',
'Hasta luego':'Hasta (until) comes from Arabic ḥattā.',
'Una mesa para dos':'Mesa is a cousin of Turkish masa (table).',
'El billete':'Cousin of Turkish bilet.',
'El pasaporte':'Cousin of Turkish pasaport.',
'El tren':'Same as Turkish tren.',
'El autobús':'Cousin of Turkish otobüs.',
'Una tostada':'Cousin of Turkish tost.',
'El teléfono':'Cousin of Turkish telefon.',
'Un zumo de naranja':'Naranja comes from Arabic nāranj.',
'Una taza de té':'Taza comes from Arabic ṭāsa, like Turkish tas.',
'El arroz':'Comes from Arabic aruzz.',
'Las aceitunas':'Comes from Arabic zaytūn, like Turkish zeytin.',
'El aceite de oliva':'Aceite comes from Arabic az-zayt, like Turkish zeytinyağı.',
'Ojalá':'Comes from Arabic law šā\' Allāh, close to inşallah.',
'La fábrica':'Cousin of Turkish fabrika.'
};
const SURVIVAL=[
['Basics',['Hola','Por favor','Gracias','Perdón','Disculpe','No entiendo','¿Habla inglés?','Más despacio, por favor']],
['Café and restaurant',['Quisiera...','Un café con leche','Agua sin gas','¿Qué me recomienda?','Soy alérgico a...','Sin...','La cuenta, por favor','¿Puedo pagar con tarjeta?','¿Dónde están los servicios?']],
['Getting around',['¿Dónde está...?','Quiero ir a...','Al hotel, por favor','De ida y vuelta','A la derecha','A la izquierda','Todo recto','¿Cuánto cuesta?']],
['If something goes wrong',['¡Ayuda!','¿Puede ayudarme?','El 112','Necesito un médico','¿Dónde está la farmacia más cercana?','He perdido mi pasaporte']]
];
