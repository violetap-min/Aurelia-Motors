const autos = [
  // PICKUPS
  {id:1,categoria:"pickups",nombre:"Ford F-150",imagen:"ford-f150.jpeg",tipo:"Pickup",detalle:"V8 / cabina amplia",precio:"Desde $899,000 MXN"},
  {id:2,categoria:"pickups",nombre:"Chevrolet Silverado",imagen:"chevrolet-silverado.jpeg",tipo:"Pickup",detalle:"Motor potente / gran capacidad",precio:"Desde $950,000 MXN"},
  {id:3,categoria:"pickups",nombre:"Toyota Hilux",imagen:"toyota-hilux.jpeg",tipo:"Pickup",detalle:"Resistente / uso mixto",precio:"Desde $520,000 MXN"},
  {id:4,categoria:"pickups",nombre:"RAM 1500",imagen:"ram-1500.jpeg",tipo:"Pickup",detalle:"Confort premium / gran tamaño",precio:"Desde $1,050,000 MXN"},
  {id:5,categoria:"pickups",nombre:"Nissan Frontier",imagen:"nissan-frontier.jpeg",tipo:"Pickup",detalle:"Versátil / doble cabina",precio:"Desde $590,000 MXN"},
  {id:6,categoria:"pickups",nombre:"GMC Sierra",imagen:"gmc-sierra.jpeg",tipo:"Pickup",detalle:"Acabados premium / potente",precio:"Desde $1,100,000 MXN"},
  {id:7,categoria:"pickups",nombre:"Ford Ranger",imagen:"ford-ranger.jpeg",tipo:"Pickup",detalle:"Mediana / todoterreno",precio:"Desde $720,000 MXN"},
  {id:8,categoria:"pickups",nombre:"Toyota Tacoma",imagen:"toyota-tacoma.jpeg",tipo:"Pickup",detalle:"Aventura / doble cabina",precio:"Desde $780,000 MXN"},
  {id:9,categoria:"pickups",nombre:"Chevrolet Colorado",imagen:"chevrolet-colorado.jpeg",tipo:"Pickup",detalle:"Mediana / tecnología",precio:"Desde $690,000 MXN"},
  {id:10,categoria:"pickups",nombre:"Nissan Titan",imagen:"nissan-titan.jpeg",tipo:"Pickup",detalle:"Gran tamaño / fuerza",precio:"Desde $980,000 MXN"},
  {id:11,categoria:"pickups",nombre:"Mitsubishi L200",imagen:"mitsubishi-1200.jpeg",tipo:"Pickup",detalle:"Trabajo / doble cabina",precio:"Desde $570,000 MXN"},
  {id:12,categoria:"pickups",nombre:"Volkswagen Amarok",imagen:"volkswagen-amarok.jpeg",tipo:"Pickup",detalle:"Diseño / confort",precio:"Desde $850,000 MXN"},

  // SUV
  {id:13,categoria:"suv",nombre:"Toyota RAV4",imagen:"toyota-rav4.jpeg",tipo:"SUV",detalle:"Familiar / eficiente",precio:"Desde $620,000 MXN"},
  {id:14,categoria:"suv",nombre:"Mazda CX-5",imagen:"mazda-cx5.jpeg",tipo:"SUV",detalle:"Diseño / comodidad",precio:"Desde $590,000 MXN"},
  {id:15,categoria:"suv",nombre:"Honda CR-V",imagen:"honda-crv.jpeg",tipo:"SUV",detalle:"Espaciosa / familiar",precio:"Desde $680,000 MXN"},
  {id:16,categoria:"suv",nombre:"Hyundai Tucson",imagen:"hyundai-tucson.jpeg",tipo:"SUV",detalle:"Tecnología / diseño",precio:"Desde $570,000 MXN"},
  {id:17,categoria:"suv",nombre:"Kia Sportage",imagen:"kia-sportage.jpeg",tipo:"SUV",detalle:"Confort / tecnología",precio:"Desde $560,000 MXN"},
  {id:18,categoria:"suv",nombre:"Volkswagen Tiguan",imagen:"volkswagen-tiguan.jpeg",tipo:"SUV",detalle:"Espaciosa / versátil",precio:"Desde $650,000 MXN"},
  {id:19,categoria:"suv",nombre:"Toyota Corolla Cross",imagen:"toyota-corolla-cross.jpeg",tipo:"SUV",detalle:"Compacta / eficiente",precio:"Desde $490,000 MXN"},
  {id:20,categoria:"suv",nombre:"Toyota 4Runner",imagen:"toyota-4runner.jpeg",tipo:"SUV",detalle:"Aventura / robusta",precio:"Desde $890,000 MXN"},
  {id:21,categoria:"suv",nombre:"Chevrolet Equinox",imagen:"chevrolet-equinox.jpeg",tipo:"SUV",detalle:"Familiar / moderna",precio:"Desde $560,000 MXN"},
  {id:22,categoria:"suv",nombre:"Ford Escape",imagen:"ford-escape.jpeg",tipo:"SUV",detalle:"Urbana / cómoda",precio:"Desde $540,000 MXN"},
  {id:23,categoria:"suv",nombre:"Nissan X-Trail",imagen:"nissan-xtrail.jpeg",tipo:"SUV",detalle:"Tres filas / familiar",precio:"Desde $610,000 MXN"},
  {id:24,categoria:"suv",nombre:"Kia Seltos",imagen:"kia-seltos.jpeg",tipo:"SUV",detalle:"Compacta / juvenil",precio:"Desde $430,000 MXN"},

  // TODOTERRENO
  {id:25,categoria:"todoterreno",nombre:"Jeep Wrangler",imagen:"jeep-wrangler.jpeg",tipo:"Todoterreno",detalle:"4x4 / aventura",precio:"Desde $1,050,000 MXN"},
  {id:26,categoria:"todoterreno",nombre:"Ford Bronco",imagen:"ford-bronco.jpeg",tipo:"Todoterreno",detalle:"4x4 / diseño robusto",precio:"Desde $1,150,000 MXN"},
  {id:27,categoria:"todoterreno",nombre:"Toyota Land Cruiser",imagen:"toyota-land-cruiser.jpeg",tipo:"Todoterreno",detalle:"Lujo / capacidad 4x4",precio:"Desde $2,000,000 MXN"},
  {id:28,categoria:"todoterreno",nombre:"Suzuki Jimny",imagen:"suzuki-jimny.jpeg",tipo:"Todoterreno",detalle:"Compacto / 4x4",precio:"Desde $470,000 MXN"},
  {id:29,categoria:"todoterreno",nombre:"Land Rover Defender",imagen:"land-rover-defender.jpeg",tipo:"Todoterreno",detalle:"Premium / aventura",precio:"Desde $2,100,000 MXN"},
  {id:30,categoria:"todoterreno",nombre:"Mercedes-Benz Clase G",imagen:"mercedes-clase-g.jpeg",tipo:"Todoterreno",detalle:"Lujo / 4x4",precio:"Desde $4,000,000 MXN"},
  {id:31,categoria:"todoterreno",nombre:"Jeep Gladiator",imagen:"jeep-gladiator.jpeg",tipo:"Todoterreno",detalle:"Pickup 4x4 / aventura",precio:"Desde $1,250,000 MXN"},
  {id:32,categoria:"todoterreno",nombre:"Toyota 4Runner TRD Pro",imagen:"toyota-4runner-trd.jpeg",tipo:"Todoterreno",detalle:"Preparación off-road",precio:"Desde $1,150,000 MXN"},
  {id:33,categoria:"todoterreno",nombre:"Ford Bronco Raptor",imagen:"ford-bronco-raptor.jpeg",tipo:"Todoterreno",detalle:"Alto desempeño off-road",precio:"Desde $1,900,000 MXN"},
  {id:34,categoria:"todoterreno",nombre:"INEOS Grenadier",imagen:"ineos-grenadier.jpeg",tipo:"Todoterreno",detalle:"Diseño utilitario / 4x4",precio:"Desde $1,800,000 MXN"},
  {id:35,categoria:"todoterreno",nombre:"Lexus GX",imagen:"lexus-gx.jpeg",tipo:"Todoterreno",detalle:"Lujo / capacidad 4x4",precio:"Desde $1,700,000 MXN"},
  {id:36,categoria:"todoterreno",nombre:"Jeep Grand Cherokee Trailhawk",imagen:"jeep-grand-cherokee.jpeg",tipo:"Todoterreno",detalle:"Confort / aventura",precio:"Desde $1,250,000 MXN"},

  // FAMILIARES
  {id:37,categoria:"familiares",nombre:"Kia Sorento",imagen:"kia-sorento.jpeg",tipo:"Familiar",detalle:"Tres filas / espaciosa",precio:"Desde $780,000 MXN"},
  {id:38,categoria:"familiares",nombre:"Toyota Highlander",imagen:"toyota-highlander.jpeg",tipo:"Familiar",detalle:"Tres filas / confort",precio:"Desde $850,000 MXN"},
  {id:39,categoria:"familiares",nombre:"Honda Pilot",imagen:"honda-pilot.jpeg",tipo:"Familiar",detalle:"Amplia / tres filas",precio:"Desde $920,000 MXN"},
  {id:40,categoria:"familiares",nombre:"Chevrolet Traverse",imagen:"chevrolet-traverse.jpeg",tipo:"Familiar",detalle:"Tres filas / tecnología",precio:"Desde $850,000 MXN"},
  {id:41,categoria:"familiares",nombre:"Mazda CX-90",imagen:"mazda-cx90.jpeg",tipo:"Familiar",detalle:"Premium / tres filas",precio:"Desde $950,000 MXN"},
  {id:42,categoria:"familiares",nombre:"Volkswagen Teramont",imagen:"volkswagen-teramont.jpeg",tipo:"Familiar",detalle:"Amplia / familiar",precio:"Desde $850,000 MXN"},
  {id:43,categoria:"familiares",nombre:"Toyota Sequoia",imagen:"toyota-sequoia.jpeg",tipo:"Familiar",detalle:"Gran tamaño / tres filas",precio:"Desde $1,500,000 MXN"},
  {id:44,categoria:"familiares",nombre:"Chevrolet Tahoe",imagen:"chevrolet-tahoe.jpeg",tipo:"Familiar",detalle:"Gran espacio / confort",precio:"Desde $1,400,000 MXN"},
  {id:45,categoria:"familiares",nombre:"Chevrolet Suburban",imagen:"chevrolet-suburban.jpeg",tipo:"Familiar",detalle:"Máximo espacio / tres filas",precio:"Desde $1,600,000 MXN"},
  {id:46,categoria:"familiares",nombre:"Ford Explorer",imagen:"ford-explorer.jpeg",tipo:"Familiar",detalle:"Tres filas / versátil",precio:"Desde $850,000 MXN"},
  {id:47,categoria:"familiares",nombre:"Ford Expedition",imagen:"ford-expedition.jpeg",tipo:"Familiar",detalle:"Gran tamaño / lujo",precio:"Desde $1,700,000 MXN"},
  {id:48,categoria:"familiares",nombre:"Kia Telluride",imagen:"kia-telluride.jpeg",tipo:"Familiar",detalle:"Tres filas / confort",precio:"Desde $900,000 MXN"}
];

const contenedor = document.getElementById("lista-autos");
const categoria = document.body.dataset.categoria || "todos";

function obtenerFavoritos() {
  return JSON.parse(localStorage.getItem("aureliaFavoritos") || "[]");
}

function guardarFavoritos(lista) {
  localStorage.setItem("aureliaFavoritos", JSON.stringify(lista));
}

function crearTarjeta(auto) {
  const favoritos = obtenerFavoritos();
  const esFavorito = favoritos.includes(auto.id);

  return `
    <article class="auto-card">
      <div class="foto-auto">
        <img src="${auto.imagen}" alt="${auto.nombre}" onerror="this.src='portada.jpg'">
        <span class="etiqueta">${auto.tipo}</span>
      </div>
      <div class="auto-info">
        <h3>${auto.nombre}</h3>
        <p>${auto.detalle}</p>
        <strong>${auto.precio}</strong>
        <div class="acciones-auto">
          <button class="btn-favorito ${esFavorito ? "activo" : ""}"
            onclick="alternarFavorito(${auto.id})">
            ${esFavorito ? "♥ Guardado" : "♡ Favorito"}
          </button>
          <a class="btn-detalle"
            href="contacto.html?auto=${encodeURIComponent(auto.nombre)}">
            Consultar
          </a>
        </div>
      </div>
    </article>`;
}

function mostrarAutos() {
  if (!contenedor) return;

  let lista = categoria === "todos"
    ? autos
    : autos.filter(auto => auto.categoria === categoria);

  if (document.body.dataset.favoritos === "true") {
    const favoritos = obtenerFavoritos();
    lista = autos.filter(auto => favoritos.includes(auto.id));
  }

  contenedor.innerHTML = lista.length
    ? lista.map(crearTarjeta).join("")
    : '<p class="sin-resultados">Todavía no tienes autos favoritos.</p>';
}

function alternarFavorito(id) {
  let favoritos = obtenerFavoritos();

  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(numero => numero !== id);
  } else {
    favoritos.push(id);
  }

  guardarFavoritos(favoritos);
  mostrarAutos();
}

document.addEventListener("DOMContentLoaded", mostrarAutos);
