<script setup>
import { ref, onMounted, onUnmounted } from "vue";

// Links principales del menú (los que tienen 'interna' navegan entre páginas)
const links = ref([
  { texto: "¿Qué es Vue?", url: "/", interna: true },
  { texto: "Estructura de carpetas", url: "/pagina-2", interna: true },
  { texto: "Componentes", url: "/componentes_3", interna: true },
  { texto: "Servicios", url: "#", desplegable: true, sublinks: [
      { texto: "Diseño web", url: "#" },
      { texto: "Desarrollo", url: "#" },
      { texto: "Marketing", url: "#" },
      { texto: "Consultoría", url: "#" },
  ]},
  { texto: "Contacto", url: "#" },
]);

// Controla si el desplegable está abierto o cerrado
const desplegableAbierto = ref(false);

// Controla si el menú cortina está abierto (solo móvil, < 450px)
const menuAbierto = ref(false);

function toggleDesplegable() {
  desplegableAbierto.value = !desplegableAbierto.value;
}

function toggleMenu() {
  menuAbierto.value = !menuAbierto.value;
}

function cerrarMenu() {
  menuAbierto.value = false;
}

// Referencia al elemento <nav> para saber si un clic ocurrió dentro o fuera
const menuEl = ref(null);

// Cierra el desplegable y el menú cortina cuando se hace clic fuera del menú
function cerrarSiClicFuera(evento) {
  if (menuEl.value && !menuEl.value.contains(evento.target)) {
    desplegableAbierto.value = false;
    menuAbierto.value = false;
  }
}

// onMounted: el componente ya está en la página, podemos escuchar el documento
onMounted(() => document.addEventListener("click", cerrarSiClicFuera));
// onUnmounted: al salir de la página, limpiamos el listener para no dejar fugas
onUnmounted(() => document.removeEventListener("click", cerrarSiClicFuera));
</script>

<template>
  <nav ref="menuEl" class="menu">
    <!-- Botón hamburguesa: solo se ve en pantallas < 450px -->
    <button class="btn-hamburguesa" @click="toggleMenu">☰</button>
    <!-- Botón de cierre (aspa): aparece sobre la cortina cuando está abierta -->
    <button
      class="btn-cerrar"
      :class="{ visible: menuAbierto }"
      @click="cerrarMenu"
    >
      ✕
    </button>
    <!-- El ul es el panel cortina en móvil; la clase 'abierto' lo desliza -->
    <ul :class="{ abierto: menuAbierto }">
      <li v-for="link in links" :key="link.texto">
        <!-- Si el link tiene sublinks, lo mostramos como desplegable -->
        <div v-if="link.desplegable" class="desplegable">
          <button class="menu-btn" @click="toggleDesplegable">
            {{ link.texto }} ▾
          </button>
          <ul v-if="desplegableAbierto" class="submenu">
            <li v-for="sub in link.sublinks" :key="sub.texto">
              <a :href="sub.url" @click="cerrarMenu">{{ sub.texto }}</a>
            </li>
          </ul>
        </div>
        <!-- Si no tiene sublinks: router-link para las rutas internas, <a> para el resto -->
        <router-link v-else-if="link.interna" :to="link.url" @click="cerrarMenu">
          {{ link.texto }}
        </router-link>
        <a v-else :href="link.url" @click="cerrarMenu">{{ link.texto }}</a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.menu {
  background-color: #333333;
  padding: 0 20px;
  position: sticky;
  top: 0;
}
.menu ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  justify-content: center;
}
.menu > ul > li {
  position: relative;
}
.menu a,
.menu .menu-btn {
  display: block;
  padding: 15px 20px;
  line-height: 1.2; /* igualar <a> y <button>: el botón no hereda line-height */
  color: #ffffff;
  text-decoration: none;
  font-size: 16px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: "Nunito Sans", Arial, sans-serif;
}
.menu a:hover,
.menu .menu-btn:hover {
  background-color: #687f97;
  font-weight: bold;
}
/* El router marca con esta clase el link de la página actual */
.router-link-active {
  background-color: #687f97;
  font-weight: bold;
}
.submenu {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 180px;
  background-color: #444444;
  flex-direction: column;
}
.submenu a:hover {
  background-color: #687f97;
}

/* Botones hamburguesa y aspa: invisibles en escritorio */
.btn-hamburguesa,
.btn-cerrar {
  display: none;
}

/* Menú cortina en pantallas de menos de 450px */
@media (max-width: 450px) {
  .menu a,
.menu .menu-btn {
    padding: 15px;
    font-size: 24px;
  }
  .btn-hamburguesa {
    display: block;
    background: none;
    border: none;
    color: #ffffff;
    font-size: 28px;
    padding: 10px 15px;
    cursor: pointer;
  }
  .menu > ul {
    /* Panel fijo fuera de la pantalla por la izquierda */
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    width: 100%; /* cortina a ancho completo */
    flex-direction: column;
    background-color: #333333;
    box-shadow: none;
    padding-top: 60px;
    z-index: 100;
    justify-content: flex-start; /* anula el centrado vertical del escritorio */
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }
  /* Con la clase 'abierto', el panel entra deslizándose */
  .menu > ul.abierto {
    transform: translateX(0);
  }
  /* Centrar el texto de todos los links, incluido el desplegable */
  .menu > ul a,
  .menu > ul .menu-btn {
    text-align: center;
  }
  /* Los <button> no se estiran solos como los <a>: hay que forzar el ancho */
  .menu > ul .menu-btn {
    width: 100%;
  }
  /* Aspa de cierre: visible solo cuando la cortina está abierta */
  .btn-cerrar {
    display: none;
    position: fixed;
    top: 10px;
    right: 40px;
    z-index: 101; /* sobre la cortina */
    background: none;
    border: none;
    color: #ffffff;
    font-size: 30px;
    line-height: 1;
    cursor: pointer;
  }
  .btn-cerrar.visible {
    display: block;
  }
  .submenu {
    position: static; /* dentro de la cortina, fluye en vertical */
    min-width: 0;
  }
}
</style>
