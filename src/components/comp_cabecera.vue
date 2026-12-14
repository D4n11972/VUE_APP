<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import vueLogo from "../assets/vue.svg";

// Texto que se escribirá letra a letra
const textoCompleto = "Vue.js";
const textoMostrado = ref("");

// Duraciones sincronizadas con la animación CSS del icono
const RETRASO_ICONO = 500; // ms que tarda el icono en aparecer
const DURACION_ICONO = 3000; // ms que dura el desplazamiento
const VELOCIDAD_ESCRITURA = 180; // ms entre letras

let temporizadorInicio = null;
let maquinaEscribir = null;

onMounted(() => {
  // Espera a que el icono termine su animación antes de escribir
  temporizadorInicio = setTimeout(() => {
    let indice = 0;
    maquinaEscribir = setInterval(() => {
      indice++;
      textoMostrado.value = textoCompleto.slice(0, indice);
      if (indice >= textoCompleto.length) clearInterval(maquinaEscribir);
    }, VELOCIDAD_ESCRITURA);
  }, RETRASO_ICONO + DURACION_ICONO);
});

// Limpieza al desmontar el componente
onUnmounted(() => {
  clearTimeout(temporizadorInicio);
  clearInterval(maquinaEscribir);
});
</script>

<template>
  <header class="cabecera">
    <h1 class="titulo">{{ textoMostrado }}<span class="cursor">|</span></h1>
    <img :src="vueLogo" alt="Logo de Vue" class="icono-vue" />
  </header>
</template>

<style scoped>
.cabecera {
  position: relative;
  width: 100%;
  height: 110px;
  background-color: #687f97;
  overflow: hidden; /* el icono entra desde fuera sin verse */
  display: flex;
  align-items: center;
}

.titulo {
  margin: 0;
  padding-left: 30px;
  color: #ffffff;
  font-size: 42px;
  font-family: "Nunito Sans", Arial, sans-serif;
  /* reserva el espacio desde el principio para que el texto no "empuje" */
  min-width: 200px;
}

/* Cursor parpadeante del efecto máquina de escribir */
.cursor {
  animation: parpadear 0.8s infinite;
}

@keyframes parpadear {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* Icono: aparece fuera por la izquierda y cruza hasta la derecha */
.icono-vue {
  position: absolute;
  top: 50%;
  left: -70px; /* fuera de la cabecera al principio */
  width: 56px;
  transform: translateY(-50%);
  opacity: 0;
  animation: desplazar 3s ease-in-out 0.5s forwards;
}

@keyframes desplazar {
  /* primer tramo: aparece mientras empieza a moverse */
  0% {
    left: -70px;
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  /* segundo tramo: sigue desplazándose ya visible */
  100% {
    left: calc(100% - 76px);
    opacity: 1;
  }
}
</style>
