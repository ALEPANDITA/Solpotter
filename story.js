// ✏️ Aquí editas textos y minijuegos. Línea = ['QUIEN','texto'] (QUIEN vacío = narrador).
// Personaje = [id, animación, posición x (0-1), alto en px]
const END_TEXT=['Feliz cumpleaños, Sol ✨','(Aquí va tu dedicatoria personal)','Una estrella, dos amigos y una promesa que durará para siempre.'];
const S=(a,b,fx)=>[a,b,fx];
// 🎵 CANCIONES del reproductor ♪ (nombre, archivo dentro de la carpeta audio). Agrega las tuyas aquí.
const SONGS=[['Tema principal (menú)','audio/theme.mp3'],['1. Un nuevo comienzo','audio/s1.mp3'],['2. Los primeros hechizos','audio/s2.mp3'],['3. Dos amigos inseparables','audio/s3.mp3'],['4. Una noche bajo las estrellas','audio/s4.mp3'],['5. El día especial','audio/s5.mp3'],['6. El despertar del dragón','audio/s6.mp3'],['7. La última batalla','audio/s7.mp3'],['8. El regalo de una estrella','audio/s8.mp3'],['9. La caja de los recuerdos','audio/s9.mp3'],['10. Más allá de las estrellas','audio/s10.mp3'],['La carta de Alepanda','audio/carta.mp3'],['Canción extra 1','audio/extra1.mp3'],['Canción extra 2','audio/extra2.mp3'],['Canción extra 3','audio/extra3.mp3']];
// ✉️ LA CARTA: cada texto es una página (máx. ~350 caracteres). Aquí pondremos la carta de Alepanda.
const LETTER=['Querida Sol: aquí irá la carta que Alepanda escribió para ti, con todos los momentos que vivieron juntos.','Con todo mi cariño, Alepanda 🐼'];
const STORY=[
{bg:1,t:'Un nuevo comienzo',ch:[['sol','walk',.3,300],['ale','idle',.72,250]],seq:[
 S('','En un mundo donde la magia forma parte de la vida, existía una antigua academia donde jóvenes de todos los rincones aprendían los secretos de los hechizos.'),
 S('SOL','¡Wow! No puedo creer que finalmente esté aquí... ¡La Academia de Magia!'),
 S('SOL','Espero no hacer explotar nada el primer día.'),
 S('ALEPANDA','¡AUCH! ¡Mi sombrero!','shake'),
 {type:'T',mode:'fall',em:'🎩',need:3,txt:'¡Toca los sombreros antes de que caigan!'},
 S('SOL','¿Estás bien?'),S('ALEPANDA','¡Sí, sí! Todo bajo control. Fue una entrada perfectamente planeada.'),
 S('SOL','¿Seguro? JAJAJA.'),S('ALEPANDA','Bueno... quizás no tanto.'),
 S('SOL','Soy Sol. Mucho gusto.'),S('ALEPANDA','¡Yo soy Alepanda! Futuro gran maestro de la magia. Bueno... eso espero.'),
 S('','Y así, entre una caída y unas cuantas risas, comenzó una amistad inesperada.')]},
{bg:2,t:'Los primeros hechizos',ch:[['sol','idle',.28,300],['ale','idle',.66,250],['prof','idle',.88,230]],seq:[
 S('PROFESOR','¡Bienvenidos, aprendices! Hoy aprenderán a controlar la energía mágica.'),
 S('SOL','¿Crees que podamos hacerlo?'),S('ALEPANDA','¡Obviamente! ¿Qué tan difícil puede ser?'),
 S('PROFESOR','Primer hechizo: ¡LUMOS!'),
 {type:'H',zone:[.72,.92],glow:'#ffd66b',txt:'Mantén presionado y suelta en la zona dorada'},
 S('SOL','¡Lo hice! ¡ALEPANDA, MIRA!'),S('ALEPANDA','¡Te salió increíble!'),
 S('ALEPANDA','Ahora yo... ¡uy!','shake'),
 {type:'T',mode:'drift',em:'💨',need:5,txt:'¡Ayuda a Alepanda! Toca el humo verde'},
 S('ALEPANDA','Era una versión avanzada. Todavía no están preparados para verla.'),
 S('ALEPANDA','Cuando sonríes porque te sale un hechizo, parece que hasta la magia funciona mejor.'),
 S('SOL','¿Eh? JAJAJA. ¡Concéntrate en tu hechizo!'),
 S('','Desde aquel día comenzaron a practicar juntos. Él siempre encontraba la manera de hacerla reír.')]},
{bg:3,t:'Dos amigos inseparables',ch:[['sol','idle',.3,300],['ale','idle',.7,250]],seq:[
 S('','Pasaron los días y las semanas. Sol y Alepanda comenzaron a pasar todo el tiempo juntos.'),
 S('SOL','¡Alepanda! Estamos buscando unos libros... ¿me ayudas a encontrarlos?'),
 {type:'T',mode:'static',em:['📖','🧪','🍰'],pos:[[170,330],[790,300],[480,250]],need:3,txt:'Toca los objetos mágicos escondidos'},
 S('ALEPANDA','Encontré uno de pociones.'),S('SOL','Tiene una receta de pastel de chocolate en la portada...'),
 S('ALEPANDA','¡Las pociones también pueden ser deliciosas!'),
 S('ALEPANDA','Me gusta estudiar contigo. Las clases son mucho más divertidas cuando estás aquí.'),
 S('SOL','A mí también me gusta estar contigo, Alepanda.'),
 S('ALEPANDA','Entonces tenemos que seguir siendo compañeros siempre.'),S('SOL','¡Trato hecho!'),
 S('','Ambos sabían que aquella amistad se había convertido en algo muy especial.')]},
{bg:4,t:'Una noche bajo las estrellas',ch:[['sol','idle',.28,300],['ale','idle',.5,250]],seq:[
 S('SOL','¡Mira cuántas estrellas!'),S('SOL','Dicen que si encuentras una estrella fugaz, puedes pedir un deseo.'),
 {type:'T',mode:'star',em:'⭐',need:3,txt:'¡Atrapa 3 estrellas fugaces!'},
 S('ALEPANDA','Entonces ya sé qué voy a pedir.'),S('SOL','¿Y qué vas a pedir?'),
 S('ALEPANDA','No te voy a decir. Si lo digo, no se cumple.'),
 S('ALEPANDA','Oye, Sol... ¿sabes qué día es mañana?'),S('SOL','¿Mañana? ¿Hay examen?'),
 S('ALEPANDA','JAJAJA. No, despistada. Es un día bastante importante.'),
 S('','Sol no lo sabía todavía, pero Alepanda llevaba días preparando algo para ella. Mañana sería su cumpleaños.')]},
{bg:5,t:'El día especial',ch:[['sol','idle',.3,300],['ale','idle',.68,250]],seq:[
 S('SOL','¡Este lugar es precioso!'),S('ALEPANDA','Pensé que podríamos explorar un rato antes de volver a la academia.'),
 {type:'T',mode:'drift',em:'✨',need:6,txt:'Junta luciérnagas para iluminar el camino'},
 S('SOL','¡Mira! ¡Ya puedo controlar una esfera de energía!'),
 {type:'H',zone:[.72,.92],glow:'#ffd66b',txt:'Mantén presionado para crear la esfera'},
 S('ALEPANDA','¡Eso fue increíble! Algún día serás una gran hechicera.'),
 S('','Un fuerte rugido sacude el bosque...','shake'),S('SOL','¿Q-qué fue eso?'),
 S('','Sin que lo supieran, el dragón ancestral que dormía bajo el castillo había conseguido escapar.')]},
{bg:2,t:'El despertar del dragón',ch:[['sol','idle',.2,300],['ale','idle',.4,250],['drg','idle',.78,400]],seq:[
 S('PROFESOR','¡El dragón ha escapado! ¡Todos deben ponerse a salvo!','shake'),
 S('ALEPANDA','¡No podemos dejar que destruya la academia!'),
 {type:'D',time:10,txt:'Toca izquierda o derecha para esquivar el fuego'},
 S('SOL','Estoy bien... pero no podemos vencerlo.'),S('SOL','Alepanda... tengo miedo.'),
 S('ALEPANDA','Escúchame, Sol.'),
 S('ALEPANDA','Chetito, prometo cuidarte y protegerte hoy, el día de tu cumpleaños. Te quiero mucho.'),
 S('SOL','Alepanda...'),S('ALEPANDA','No voy a dejar que te pase nada. ¿Recuerdas nuestro trato? Siempre juntos.'),
 S('ALEPANDA','Además... todavía tenemos que celebrar tu cumpleaños. ¡No pienso perderme el pastel!')]},
{bg:1,t:'La última batalla',ch:[['sol','idle',.18,280],['ale','spell',.45,260],['drg','idle',.8,420]],seq:[
 S('','El pequeño panda sabía que no podía rendirse. No cuando su mejor amiga estaba en peligro.'),
 S('ALEPANDA','¡Oye, dragón! ¡Por aquí!'),
 {type:'S',need:3,txt:'Toca cuando el círculo llegue al centro'},
 S('ALEPANDA','¡POR SOL... Y POR SU CUMPLEAÑOS!'),
 {type:'M',txt:'¡Toca sin parar para lanzar NATURA MÁXIMA!'},
 S('','Una enorme explosión verde y dorada ilumina la academia. El dragón desaparece entre partículas de luz.'),
 S('SOL','¡ALEPANDA!'),S('SOL','¡Pensé que te había pasado algo! ¡No vuelvas a hacerme eso!'),
 S('ALEPANDA','JAJAJA... Te prometí que te protegería.'),
 S('SOL','Eres un tonto...'),S('ALEPANDA','Pero soy tu tonto compañero, ¿no?'),S('SOL','¡Siempre!')],after:{drg:1}},
{bg:6,t:'El regalo de una estrella',ch:[['sol','cry',.3,290],['ale','party',.7,260]],seq:[
 S('','Después de la batalla, Alepanda recordó que todavía tenía algo pendiente.'),
 S('SOL','Oye... ¿qué tienes detrás?'),S('ALEPANDA','Cierra los ojos un momento. ¡Confía en mí!'),
 {type:'T',mode:'static',em:['🎁'],pos:[[480,330]],need:1,txt:'Toca el regalo para abrirlo'},
 S('ALEPANDA','¡FELIZ CUMPLEAÑOS, SOL!'),S('SOL','¿Preparaste todo esto... para mí?'),
 S('ALEPANDA','Nada iba a impedir que celebráramos tu cumpleaños.'),
 S('SOL','Muchas gracias, Alepanda. Eres el mejor amigo que podría tener.'),
 S('ALEPANDA','Y tú eres la mejor compañera que podría haber encontrado.'),
 S('ALEPANDA','Antes de comer, tienes que pedir un deseo.'),
 {type:'T',mode:'static',em:['🕯️'],pos:[[410,255],[445,240],[480,235],[515,240],[550,255]],need:5,txt:'Enciende las velas del pastel'},
 {type:'H',blow:1,txt:'Mantén presionado para soplar y pedir tu deseo'},
 S('ALEPANDA','Feliz cumpleaños, Sol. Que nunca te falten motivos para sonreír.'),
 S('SOL','Y que nunca nos falten aventuras juntos.'),
 S('','A veces, la magia más grande de todas es tener a alguien a quien nunca quieres perder.'),
 S('SOL','¡Oye, Alepanda! ¡Guárdame un pedazo de pastel!'),S('ALEPANDA','¡LLEGASTE TARDE! ¡JAJAJA!')]}];
