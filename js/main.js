// ===== DATOS DE JUEGOS =====
var juegos = [
  {
    titulo: "Cuidador de la Granja",
    src: "https://view.genially.com/69e64b851821a59de159927d"
  },
  {
    titulo: "Rompecabezas",
    src: "https://view.genially.com/69e62c07c1f91eecc2830f02"
  },
  {
    titulo: "Desafiandote a ti mismo",
    src: "https://view.genially.com/69e692482f87e71de10bdc0b"
  },

   {
    titulo: "el cuarto juego",
    src: "https://view.genially.com/69e692482f87e71de10bdc0b"
  },

  {
    titulo: "Actividad de arrastre",
    src: "pages/actividadSelect1"
  },
   {
    titulo: "Seleccionar la respuesta",
    src: "pages/completar2"
  },

  {
    titulo: "Completar ",
    src: "pages/completar2"
  }

  ,

  {
    titulo: "Completar la frase",
    src: "pages/completarfrase"
  }
];


// ===== MODAL DE JUEGOS =====
function abrirJuego(index) {
  var juego = juegos[index];
  if (!juego) return;
  document.getElementById('juegoTitulo').textContent = juego.titulo;
  document.getElementById('juegoIframe').src = juego.src;
  var modal = document.getElementById('juegoModal');
  modal.classList.add('activo');
  document.body.style.overflow = 'hidden';
}

function cerrarJuego(event) {
  // Si se hace clic en el fondo oscuro (no en el contenido), cerrar
  if (event && event.target !== document.getElementById('juegoModal')) return;
  var modal = document.getElementById('juegoModal');
  modal.classList.remove('activo');
  document.getElementById('juegoIframe').src = '';
  document.body.style.overflow = '';
}



function cargarPagina(pagina) {
  //alert(pagina);
  fetch('pages/' + pagina)
    .then(response => {
      if (!response.ok) {
        throw new Error('Error al cargar la página');
      }
      return response.text();
    })
    .then(data => {
      document.getElementById('contenido').innerHTML = data;
      localStorage.setItem("paginaActual", pagina);
    })
    .catch(error => {
      document.getElementById('contenido').innerHTML =
        "<p>Error cargando el contenido</p>";
      console.error(error);
    });
}

document.addEventListener("DOMContentLoaded", function () {

    const paginaGuardada = localStorage.getItem("paginaActual");
    //alert(paginaGuardada);
    if (paginaGuardada) {
        cargarPagina(paginaGuardada);
    } else {
        cargarPagina("inicio.html"); 
    }

});

$(document).ready(function () {
    const year = new Date().getFullYear();
    $('#year').text(year);
});
document.addEventListener("DOMContentLoaded", () => {

    const loginScreen = document.getElementById("loginScreen");
    const appContent = document.getElementById("appContent");

    const nombreGuardado = localStorage.getItem("nombreUsuario");

    if (nombreGuardado) {

        loginScreen.style.display = "none";
        appContent.style.display = "block";

    }


    
document.getElementById("formLogin").addEventListener("submit", function(e) {

    e.preventDefault();

    const nombre = document.getElementById("inputNombre").value.trim();

    const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

    if(nombre === "" || !regex.test(nombre)) {

        alert("Ingrese un nombre válido");
        const alertContainer = document.getElementById("alertContainer");

        alertContainer.innerHTML = `
        <div class="alert alert-danger alert-dismissible fade show" role="alert">
            Ingrese un nombre válido
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
        `;

        setTimeout(() => {
            alertContainer.innerHTML = "";
        }, 3000);

    } else {

        document.getElementById("nombre").innerHTML =
        "Hola, " + nombre;

        localStorage.setItem("nombreUsuario", nombre);

        document.getElementById("loginScreen").style.display = "none";

        document.getElementById("appContent").style.display = "block";
    }

});
});
