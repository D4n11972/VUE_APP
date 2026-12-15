// Funciones necesarias para crear el router y gestionar la navegación del navegador.
import { createRouter, createWebHistory } from "vue-router";

// Importamos los componentes que se mostrarán en cada ruta.
import articulo_1 from "../components/articulo_1.vue";
import articulo_2 from "../components/articulo_2.vue";
import componentes_3 from "../components/componentes_3.vue";

// Creamos el router principal de la aplicación.
const router = createRouter({
  // createWebHistory usa la URL real del navegador sin incluir el símbolo "#".
  history: createWebHistory(),

  // Cada objeto de este array relaciona una URL con el componente que debe mostrarse.
  routes: [
    { path: "/", component: articulo_1 }, // URL inicial: muestra articulo_1.
    { path: "/pagina-2", component: articulo_2 }, // Muestra articulo_2 en /pagina-2.
    { path: "/componentes_3", component: componentes_3 }, // Muestra componentes_3 en /componentes_3.
  ],
});

export default router;
