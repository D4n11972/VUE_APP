<script setup>
import { ref } from "vue";

const vueClass = ref("pinkBG");
const Inicio = "<p>cd /Users/g5/Desktop/REP/vue-app <br> npm run dev</p>";

const estiloTexto = ref({
  fontFamily: "Arial, sans-serif",
  fontSize: "16px",
});

function cambiarClase() {
  vueClass.value = vueClass.value === "pinkBG" ? "blueBG" : "pinkBG";
}

const estiloAlterno = ref(false);

function cambiarEstilo() {
  estiloAlterno.value = !estiloAlterno.value;

  if (estiloAlterno.value) {
    estiloTexto.value.fontFamily = "Georgia, serif";
    estiloTexto.value.fontSize = "32px";
  } else {
    estiloTexto.value.fontFamily = "Arial, sans-serif";
    estiloTexto.value.fontSize = "16px";
  }
}
</script>

<template>
  <div class="container">
    <h1>¿Qué es Vue?</h1>
    <p>Contenido del componente 1</p>
  </div>
  <div v-html="Inicio"></div>
  <button class="btn-primary" @click="cambiarClase">Cambiar color</button>
  <div :class="vueClass">
    <p>Este es un div con una clase dinámica</p>
    <p>
      La directiva `v-bind` nos permite vincular un atributo HTML a los datos de
      la instancia de Vue. Esto facilita cambiar el valor del atributo de forma
      dinámica.
    </p>
    <p>v-bind:class y :class son lo mismo.</p>
  </div>
  <p v-if="vueClass === 'pinkBG'">Estás en modo rosa</p>
  <p v-else-if="vueClass === 'blueBG'">Estás en modo azul</p>
  <p v-else>Clase desconocida</p>
  <div :style="estiloTexto">
    <p>Este es un div con un estilo dinámico</p>
    <p>
      Para que el botón alterne entre los dos estilos, guarda un booleano que
      recuerde cuál está activo y cambia el estilo según su valor.
    </p>
    <p>v-bind:style y :style son lo mismo.</p>
  </div>
  <button class="btn-primary" @click="cambiarEstilo">Cambiar estilo</button>
</template>

<style>
.container {
  text-align: center;
  margin-top: 50px;
  color: #000000;
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}
.container h1 {
  font-size: 60px;
  margin-bottom: 10px;
  color: #333333;
}
.container p {
  padding-top: 30px;
  font-size: 16px;
}
.pinkBG {
  background-color: lightpink;
  color: #000000;
}
.blueBG {
  background-color: lightblue;
  color: #000000;
}
.btn-primary {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  width: 200px;
  margin-top: 20px;
  margin-bottom: 20px;
  margin-right: auto;
  margin-left: auto;
}
.btn-primary:hover {
  background-color: #0056b3;
}
</style>
