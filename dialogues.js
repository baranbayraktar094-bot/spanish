// Trip conversations. Each line: what they say (they, en), the right reply (ok, okEn) and two wrong replies (bad).
const DIALOGUES=[
{id:'cafe',name:'Ordering at a café',lines:[
 {they:'Hola, buenos días. ¿Qué le pongo?',en:'Hello, good morning. What can I get you?',ok:'Un café con leche, por favor.',okEn:'A coffee with milk, please.',bad:['Tengo una reserva.','¿Dónde está el metro?']},
 {they:'¿Algo más?',en:'Anything else?',ok:'Sí, una tostada, por favor.',okEn:'Yes, a slice of toast, please.',bad:['Hace frío.','Dos noches.']},
 {they:'¿Para tomar aquí o para llevar?',en:'To have here or to take away?',ok:'Para tomar aquí.',okEn:'To have here.',bad:['A la derecha.','Mañana.']},
 {they:'Son cuatro euros con cincuenta.',en:"That's four euros fifty.",ok:'¿Puedo pagar con tarjeta?',okEn:'Can I pay by card?',bad:['De nada.','Soy vegetariano.']},
 {they:'Sí, claro. Aquí tiene.',en:'Yes, of course. Here you are.',ok:'Muchas gracias. Hasta luego.',okEn:'Thank you very much. See you later.',bad:['Lo siento.','¿Cuántos años tienes?']}]},
{id:'restaurant',name:'Dinner at a restaurant',lines:[
 {they:'Buenas noches. ¿Cuántos son?',en:'Good evening. How many are you?',ok:'Una mesa para dos, por favor.',okEn:'A table for two, please.',bad:['Son las dos.','Dos euros.']},
 {they:'Aquí tiene la carta. ¿Qué van a beber?',en:'Here is the menu. What will you drink?',ok:'Agua sin gas, por favor.',okEn:'Still water, please.',bad:['El pasaporte.','Todo recto.']},
 {they:'¿Ya saben qué van a comer?',en:'Do you know what you will eat?',ok:'¿Qué me recomienda?',okEn:'What do you recommend?',bad:['No funciona.','Tengo fiebre.']},
 {they:'El pescado está muy bueno hoy.',en:'The fish is very good today.',ok:'Vale, el pescado para mí.',okEn:'OK, the fish for me.',bad:['Me han robado.','Solo ida.']},
 {they:'¿Alguna alergia?',en:'Any allergies?',ok:'Soy alérgico a los frutos secos.',okEn:"I'm allergic to nuts.",bad:['Estoy de vacaciones.','Es la una.']},
 {they:'¿Todo bien?',en:'Is everything OK?',ok:'Sí, está muy rico. La cuenta, por favor.',okEn:"Yes, it's delicious. The bill, please.",bad:['Más grande.','Llueve.']}]},
{id:'taxi',name:'Taking a taxi',lines:[
 {they:'Hola. ¿Adónde vamos?',en:'Hello. Where are we going?',ok:'Al hotel, por favor. Aquí está la dirección.',okEn:'To the hotel, please. Here is the address.',bad:['Un cortado.','Mucho gusto.']},
 {they:'Vale. ¿Es su primera vez en España?',en:'OK. Is it your first time in Spain?',ok:'Sí, es mi primera vez.',okEn:"Yes, it's my first time.",bad:['Solo estoy mirando.','La talla.']},
 {they:'¿De dónde es usted?',en:'Where are you from?',ok:'Soy de Turquía.',okEn:"I'm from Turkey.",bad:['Soy alérgico.','A las tres.']},
 {they:'Ya estamos. Son veinte euros.',en:"We're here. That's twenty euros.",ok:'¿Puedo pagar con tarjeta?',okEn:'Can I pay by card?',bad:['¿Qué hora es?','El postre.']},
 {they:'Sí, sin problema. ¡Buen viaje!',en:'Yes, no problem. Have a good trip!',ok:'Gracias. ¡Adiós!',okEn:'Thanks. Goodbye!',bad:['¡Ayuda!','No entiendo.']}]},
{id:'hotel',name:'Hotel check-in',lines:[
 {they:'Buenas tardes. ¿En qué puedo ayudarle?',en:'Good afternoon. How can I help you?',ok:'Hola, tengo una reserva.',okEn:'Hello, I have a booking.',bad:['Una caña, por favor.','Todo recto.']},
 {they:'¿A nombre de quién?',en:'In whose name?',ok:'A nombre de...',okEn:'In the name of... (say your name)',bad:['Por la noche.','Sin cebolla.']},
 {they:'Perfecto. Dos noches, ¿verdad?',en:'Perfect. Two nights, right?',ok:'Sí, dos noches.',okEn:'Yes, two nights.',bad:['Son las dos.','Dos euros.']},
 {they:'Su pasaporte, por favor.',en:'Your passport, please.',ok:'Aquí tiene.',okEn:'Here you are.',bad:['Me lo llevo.','Hace sol.']},
 {they:'Habitación doscientos cuatro. Aquí tiene la llave.',en:'Room 204. Here is the key.',ok:'Gracias. ¿A qué hora es el desayuno?',okEn:'Thanks. What time is breakfast?',bad:['¿Este tren va a Toledo?','Lo siento.']},
 {they:'De siete a diez, en la primera planta.',en:'From seven to ten, on the first floor.',ok:'Perfecto, muchas gracias.',okEn:'Perfect, thank you very much.',bad:['Tengo hambre.','A la izquierda.']}]},
{id:'train',name:'Buying a train ticket',lines:[
 {they:'Hola, ¿qué desea?',en:'Hello, what would you like?',ok:'Un billete para Toledo, por favor.',okEn:'A ticket to Toledo, please.',bad:['Una mesa para dos.','Estoy enfermo.']},
 {they:'¿Solo ida o ida y vuelta?',en:'One way or return?',ok:'De ida y vuelta.',okEn:'Return.',bad:['Por la mañana.','Más pequeño.']},
 {they:'¿Para hoy?',en:'For today?',ok:'Sí, para hoy, por la mañana.',okEn:'Yes, for today, in the morning.',bad:['Ayer.','Cinco euros.']},
 {they:'Hay un tren a las diez y media.',en:'There is a train at half past ten.',ok:'Vale. ¿De qué andén sale?',okEn:'OK. Which platform does it leave from?',bad:['Me duele la cabeza.','¡Qué bonito!']},
 {they:'Del andén cuatro.',en:'From platform four.',ok:'Muchas gracias.',okEn:'Thank you very much.',bad:['Igualmente.','Encantado.']}]},
{id:'pharmacy',name:'At the pharmacy',lines:[
 {they:'Buenos días. ¿Qué le pasa?',en:"Good morning. What's wrong?",ok:'Me duele la cabeza.',okEn:'I have a headache.',bad:['Me gusta mucho.','Una caña.']},
 {they:'¿Tiene fiebre?',en:'Do you have a fever?',ok:'No, no tengo fiebre.',okEn:"No, I don't have a fever.",bad:['Sí, el pescado.','A la derecha.']},
 {they:'Tome esto, dos veces al día.',en:'Take this, twice a day.',ok:'Vale. ¿Cuánto es?',okEn:'OK. How much is it?',bad:['Tengo una reserva.','Solo ida.']},
 {they:'Son seis euros.',en:"That's six euros.",ok:'Aquí tiene. Gracias.',okEn:'Here you are. Thanks.',bad:['¿Dónde está el baño?','Son las seis.']}]},
{id:'shop',name:'In a shop',lines:[
 {they:'Hola, ¿le puedo ayudar?',en:'Hello, can I help you?',ok:'No, gracias. Solo estoy mirando.',okEn:"No, thanks. I'm just looking.",bad:['Dos noches.','Tengo sed.']},
 {they:'Muy bien. Si necesita algo, me dice.',en:'Very good. If you need anything, just tell me.',ok:'Perdón, ¿tiene esto en azul?',okEn:'Excuse me, do you have this in blue?',bad:['Tengo fiebre.','La cuenta, por favor.']},
 {they:'Sí, aquí lo tiene. ¿Qué talla?',en:'Yes, here it is. What size?',ok:'Mediana, por favor.',okEn:'Medium, please.',bad:['A las diez.','Agua con gas.']},
 {they:'¿Quiere probárselo?',en:'Would you like to try it on?',ok:'No, gracias. Me lo llevo.',okEn:"No, thanks. I'll take it.",bad:['Soy de Turquía.','Lejos.']},
 {they:'¿Quiere una bolsa?',en:'Would you like a bag?',ok:'No, gracias.',okEn:'No, thanks.',bad:['Muy bien, ¿y tú?','El andén.']}]}
];
