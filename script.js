const regalos = [
  {
    fecha: 1,
    tipo: "carta",
    icono: "imagenes/carta.png",
    titulo: "Carta",
    contenido: "Amor te hice este calendario de adviento con mucho amor y con mucha dedicacion para vosss,para que sepas lo mucho que te amo cada dia de cada mes de diciembre,espero que difrutes,son minis sorpresas que hice,te amo millones gracias por siempre estar para mi  y escucharme siempre"
  },
  {
    fecha: 2,
    tipo: "cancion",
    icono: "imagenes/musica.png",
    titulo: "Musicaa",
    contenido: "cada que escuches esta cancion quiero que recuerdes lo mucho que te amo y lo mucho que me haces feliz,espero que difrutes de esta cancion y de todas las sorpresas que hice para vos.",
    audio: "Rata Blanca - Mujer Amante(mp3j.cc).mp3"
  },
  {
    fecha: 3,
    tipo: "imagen",
    icono: "imagenes/gatito.png",
    titulo: "Gatitosss",
    contenido: "Cada gatito gris que veome recuerda a vos,de lo tan lindo que sos y de lo mucho que me haces feliz,y tan amoroso que sos conmigo te amo mushooo mi niñooo",
    imagen: "imagenes/gatito-gris.png"
  },
  {
    fecha: 4,
    tipo: "texto",
    icono: "imagenes/luna.png",
    titulo: "Llamadas",
    contenido: "No sabes lo que me encanta hacer llamadas con vos son las mejores llamadas del mundo,fuiste el unico que hice llamadas hasta muy tarde,y amo cuando me decis te amo en llamda tu voz suena tan linda de vvd,amo hacerlas siempre seran uno de mis momentos favoritos"
  },
{
  fecha: 21,
  tipo: "texto",
  icono: "imagenes/flores.png",
  titulo: "Flores para ti",
  contenido: "Este dia quise regalarte un ramo de flores por que como estamos a distancia no puedo reglarte ninguno aunque me gustaria mucho hacerlo por que no hay muchas chicas que regalan flores a los hombres pero o lo veo un regalo super tierno que por ejemplo ves unas flores y te recuerda a el es algo que me encnataria reglarte,te amo demasido",
  ramo: "imagenes/ramito-azul.jpg"
},
  {
    fecha: 6,
    tipo: "imagen",
    icono: "imagenes/pompompurin.png",
    titulo: "Pompompurin",
    contenido: "Pompompurin porque no sé por qué pero me hace acordar muchísimo a vos JAJAJA, quizás por lo tierno que es o por esa cosita que tiene que me hace pensar en vos,tambien por que es muy amigo de cinnamorroll y me hace acordar cuando eramos amigos,por que nos ayudabamos muchisimo mas ahora y te lo agradezco una banda así que hoy te dejo un pedacito de él para que tengas algo lindo espero que te guste mucho y tenkui por ser vos :3",
  },
  {
    fecha: 7,
    tipo: "texto",
    icono: "imagenes/videojuegos.png",
    titulo: "Brawl Stars",
    contenido: "Puse Brawl Stars porque es un juego que jugamos muy pocas veces pero fueron unos de mis momentos más preciados y que me encanta recordar cuando siempre me moría y vos me ayudabas y matabas al que me había matado JAJAJA TE JURO QUE ES DE LAS COSAS MÁS LINDAS DEL MUNDO aunque sea algo muy sencillo para vos, para mí era como si estuvieras sacándome de una torre muy alta JAJJAJA osea como si estuvieras luchando por mí y no sé me parecía demasiado tierno, son de esos momentos chiquitos que nunca me olvido y que me encanta recordar, te amo mushooo 💗"
  },
  {
    fecha: 8,
    tipo: "carta",
    icono: "imagenes/corazon.png",
    titulo: "Una razón para quererte",
    contenido: "Una razón para quererte,tengo tantas razones para querer de vdd una de ellas son lo lindo que sos conmigo incluso en cosas que quizás para vos son muy pequeñas pero para mí significan muchishimo amo recordar cosas pequeñas como un simple te amo que sale de la nada, me gusta cómo podés hacer que un momento cualquiera se convierta en uno de mis recuerdos favoritos como a veces sin darte cuenta me hacés sentir acompañada y como tu forma de ser puede hacerme feliz no sé si alguna vez te das cuenta de todas esas cositas pero yo si lo peor es que  las anoto y las guardo, por eso te quiero y tengo más razones para quererte siempre"
  },
  {
    fecha: 9,
    tipo: "cancion",
    icono: "imagenes/musica.png",
    titulo: "Una canción para nosotros",
    contenido: "Me acuerdo que una de las primeras canciones que me dijiste que te recuerda a mí es Francés Limón ya que una vez lo dije en mi canal, y amé que te hayas acordado de eso más porque es una canción que me gusta muchísimo cada vez que la escucho me hace acordar a vos y a ese momento es lindo saber que una canción puede hacer que nos acordemos el uno del otro asi que ahora cada vez que la escucho también pienso en vos",
    audio: "Frances Limon.mp4"
  },
  {
    fecha: 10,
    tipo: "imagen",
    icono: "imagenes/recuerdo.png",
    titulo: "Un recuerdo bonito",
    contenido: "Tengo tantos recuerdos lindos con vos que se me vienen a la cabeza pero uno que no olvido nunca es ese día que hicimos llamada en la pijamada donde estaba con las chicas fue uno de los mejores momentos del mundo porque me acuerdo que no me quería ir a dormir, ya que me había quedado pensando en ese momento en el que hablamos una banda y nos conocimos más fue un día muy lindo y creo que en esa llamada empecé a sentir cosas por vos por lo cómoda que me sentía estando con vos no sé fue un momento que guardé muchísimo y que hasta hoy me encanta recordar",
    imagen: "imagenes/recuerdos2.gif"
  },
  {
    fecha: 11,
    tipo: "texto",
    icono: "imagenes/estrella.png",
    titulo: "Algo que admiro de vos",
    contenido: "Algo que admiro muchísimo de vos es tu forma de ser me gusta como podés ser vos mismo y cómo tenés esa manera de hacer que las personas se sientan cómodas con vos admiro muchas cosas de vos aunque quizás nunca te las haya dicho admiro las cosas que te gustan como hablas de ellas tu forma de pensar y muchas cositas que quizás para vos son normales pero que yo noto muchísimo me gusta poder conocer cada vez más de vos y descubrir todas esas cosas que te hacen ser quien sos de vdd hay muchísimas cosas que admiro de vos y aunque no siempre te lo diga espero que nunca dudes de lo mucho que valés"
  },
  {
    fecha: 12,
    tipo: "carta",
    icono: "imagenes/carta.png",
    titulo: "10 cosas que me gustan de vos",
    contenido: "1 Tu forma de ser porque tenés algo que te hace ser vos y me encanta 2 Tu voz podría escucharte hablar durante horas 3 Tu humor y todas las cosas que decís JAJAJA 4 La manera en la que me escuchas cuando te cuento algo 5 Tus gustos me gusta conocerlas cosas que te gustan y escucharte hablar de ellas 6 Tu forma de expresarte incluso cuando no sabés cómo decir algo 7 Lo lindo que sos no solamente por fuera sino también por las cositas que tenés como persona 8 las veces que me terminás haciendo reír sin darte cuenta 9 Los pequeños detalles que tenes esas cosas que quizás no notas pero que yo sí guardo muchísimo 10 Que seas vos porque si tuviera que elegir entre conocerte de nuevo o no hacerlo volveria a elegir conocerte"
  },
  {
    fecha: 13,
    tipo: "texto",
    icono: "imagenes/telefono.png",
    titulo: "LLamada",
    contenido: "simpre amare hacer llamdas con vos aunque no se note son unas de mis cosas favoritas"
  },
  {
    fecha: 14,
    tipo: "cancion",
    icono: "imagenes/musica.png",
    titulo: "Musica",
    contenido: "Me acuerdo que esta fue una de la primera cancion que pusiste en la playlist que armamos juntos y me hace acordar mucho a vos",
    audio: "Oye Mi Amor.mp4"
  },
  {
    fecha: 15,
    tipo: "texto",
    icono: "imagenes/regalo.png",
    titulo: "5 cosas que admiro de vos",
    contenido: "1 Admiro tu forma de ser porque tenes una personalidad que te hace único y me gusta que seas vos mismo 2 Admiro como podés hacer reír  y como sin darte cuenta podés hacer que un momento sea mucho más lindo 3 Admiro la forma en la que seguís adelante con tus cosas incluso cuando quizas no todo sale como querés 4 Admiro tu manera de escuchar porque me gusta sentir que puedo contarte cosas y ser yo misma 5 Admiro todo lo que sos incluso esas cosas de vos que quizás vos no valorás tanto pero para mi son importantes y espero que algún día puedas ver lo lindo que hay en vos"
  },
  {
    fecha: 16,
    tipo: "imagen",
    icono: "imagenes/gatito.png",
    titulo: "gatitos",
    contenido: "ME HACE ACORADAR A VOS AJJAJ",
    imagen: "imagenes/otro-gatito.gif"
  },
  {
    fecha: 17,
    tipo: "texto",
    icono: "imagenes/videojuegos.png",
    titulo: "Roblox",
    contenido: "me acurdo que una vez jugamos un juego de roblox de migajear AJAJJA fue lo mas gracioso del mundo me diverti una banda con vos"
  },
  {
    fecha: 18,
    tipo: "carta",
    icono: "imagenes/corazon.png",
    titulo: "Lo que extraño de ti",
    contenido: "Extraño muchísimas cosas de vos y creo que nunca terminaría de nombrarlas pero una de las cosas que más extraño son nuestras llamadas extraño escuchar tu voz hablar de cualquier cosa y quedarme escuchandote aunque no estemos hablando de nada importante extraño esas veces en las que nos reiamos por cualquier cosa y cuando podiamos pasar horas hablando sin darnos cuenta de cuanto tiempo habia pasado extraño esos pequeños momentos que significan muchisimo para mi extraño esa manera que tenes de hacer que todo se sienta mas lindo de vdd hay muchas cosas que extraño de vos y aunque no siempre te lo diga son recuerdos que sigo guardando con muchísimo cariño"
  },
  {
    fecha: 19,
    tipo: "cancion",
    icono: "imagenes/musica.png",
    titulo: "Musica",
    contenido: "hay una cancion que es bye bye que me hace acordar una banda a vos esa cancion es una de mis favoritas gracias a vos AJAJJA",
  },
  {
    fecha: 20,
    tipo: "texto",
    icono: "imagenes/nube.png",
    titulo: "Un deseo para nosotros",
    contenido: "Mi deseo para nosotros es que siempre podamos conservar ese cariño que nos tenemos que nunca nos falte la confianza para hablar y que podamos seguir compartiendo momentos lindos sin importar como cambien las cosas con el tiempo deseo que ambos seamos felices que podamos cumplir muchas de las cosas que alguna vez soñamos y que siempre guardemos con cariño todo lo lindo que compartimos de vdd deseo muchas cosas lindas para vos y para nosotros"
  },
  {
    fecha: 21,
    tipo: "imagen",
    icono: "imagenes/flores.png",
    titulo: "Por que te amo",
    contenido: "Te amo porque sos vos porque de alguna manera lograste convertirte en una persona muy importante para mi porque me gusta conocerte cada vez mas escuchar tus cosas compartir momentos con vos y guardar recuerdos que quizas para otros son simples pero para mi significan muchisimo te amo por todas esas pequeñas cosas que te hacen ser quien sos y por todo lo lindo que alguna vez me hiciste sentir podria darte muchisimas razones pero creo que al final todas terminan en lo mismo te amo porque sos una personita que quiero muchisimo ",
  },
  {
    fecha: 22,
    tipo: "texto",
    icono: "imagenes/corazon.png",
    titulo: "Mi momento favorito",
    contenido: "No se si tengo un solo momento favorito con vos porque hay muchisimos que guardo con cariño pero creo que mis favoritos son esos en los que simplemente estamos hablando o contando cosas sin darnos cuenta de cuanto tiempo paso esos momentos en los que todo se siente tan lindos y no hace falta hacer nada especial para que sea lindo son momentos que me gusta recordar y que siempre voy a guardar conmigo"
  },
  {
    fecha: 23,
    tipo: "carta",
    icono: "imagenes/carta.png",
    titulo: "Casi Navidad",
    contenido: "Ya casi es Navidad amorr y queria dejarte algo antes de que llegue espero que estos dias hayan sido lindos para vos y que cada una de las cositas que te fui dejando te haya sacado aunque sea una pequeña sonrisa hice todo esto con mucho cariño y pensando en vos me gusto poder buscar recuerdos pensar en cosas que me hacen acordar a vos y compartirlas de esta manera espero que tengas una Navidad muy linda y que te pasen cosas bonitas"
  },
  {
    fecha: 24,
    tipo: "carta",
    icono: "imagenes/regalo.png",
    titulo: "Feliz Navidad  amor",
    contenido: "Feliz Navidad mi niño espero que hoy tengas un dia muy lindooo que estes rodeado de las personas que queres y que puedas disfrutar muchisimo queria aprovechar este dia para decirte que te amo demasiado y que me alegra haberte conocido gracias por todos esos momentos que alguna vez compartimos por los momento,las conversaciones  y todos esos recuerdos que guardo con tanto cariño espero que te regalen muchisimas cosas lindas porque de vdd te las mereces, y si no lo hacen pos ya tienes un regalo mio que es todo el amor que tengo por vos nunca olvides lo mucho que vales y lo especial que sos te amoo mushoo y espero que esta navidad sea muy bonita para vos muakmuak"
  }
];
const MODO_PRUEBA = false;

const ahora = new Date();
const esDiciembre = ahora.getMonth() === 11;
const diaActual = esDiciembre ? ahora.getDate() : 0;

const calendario = document.getElementById("calendario");
const modal = document.getElementById("modal");
const contenidoRegalo = document.getElementById("contenido-regalo");
const estado = document.getElementById("estado");

if (MODO_PRUEBA) {
  estado.textContent = "Modo de prueba: todos los regalos están abiertos.";
} else if (!esDiciembre) {
  estado.textContent = "El calendario se abrirá durante diciembre.";
} else {
  estado.textContent = `Hoy puedes abrir hasta el regalo ${Math.min(diaActual, 24)}.`;
}

regalos.forEach((regalo) => {
  const boton = document.createElement("button");
  boton.className = "regalo";

  const desbloqueado =
    MODO_PRUEBA ||
    (esDiciembre && regalo.fecha <= diaActual && regalo.fecha <= 24);

  boton.disabled = !desbloqueado;
  boton.classList.add(desbloqueado ? "abierto" : "bloqueado");

  const rutaIcono = desbloqueado
    ? regalo.icono
    : "imagenes/candado-azul.png";

  const textoAlternativo = desbloqueado ? "" : "Regalo bloqueado";

  boton.innerHTML = `
    <img src="${rutaIcono}" alt="${textoAlternativo}" class="icono-img">
    <span class="numero">${String(regalo.fecha).padStart(2, "0")}</span>
    <span class="etiqueta">
      ${desbloqueado ? "Abrir regalo" : `Espera al día ${regalo.fecha}`}
    </span>
  `;

  boton.addEventListener("click", () => {
    if (desbloqueado) abrirRegalo(regalo);
  });

  calendario.appendChild(boton);
});

function abrirRegalo(regalo) {
  let html = `
    <article class="regalo-contenido">
      <img src="${regalo.icono}" alt="" class="icono-img icono-modal">
      <h2>${regalo.titulo}</h2>
      <p>${regalo.contenido}</p>
  `;

  if (regalo.tipo === "cancion") {
    html += `
      <div class="disco">
        <img src="imagenes/musica.png" alt="" class="icono-disco">
      </div>
      ${
        regalo.audio
          ? `<audio controls src="${regalo.audio}"></audio>`
          : `<p class="ayuda">Añade la ruta del archivo de audio en la propiedad "audio".</p>`
      }
    `;
  }

  if (regalo.imagen) {
    html += `
      <img
        src="${regalo.imagen}"
        alt="${regalo.titulo}"
        class="imagen-regalo"
        onerror="this.style.display='none'"
      >
    `;
  }
  if (regalo.ramo) {
  html += `
    <img
      src="${regalo.ramo}"
      alt="Ramito azul"
      class="ramito-azul"
      onerror="this.style.display='none'"
    >
  `;
}

  html += `</article>`;

  contenidoRegalo.innerHTML = html;
  modal.showModal();

  const audio = contenidoRegalo.querySelector("audio");
  const disco = contenidoRegalo.querySelector(".disco");

  if (audio && disco) {
    audio.addEventListener("play", () => disco.classList.add("girando"));
    audio.addEventListener("pause", () => disco.classList.remove("girando"));
    audio.addEventListener("ended", () => disco.classList.remove("girando"));
  }
}

document.getElementById("cerrar").addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("click", (evento) => {
  if (evento.target === modal) {
    modal.close();
  }
});