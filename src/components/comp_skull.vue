<script setup>
import { ref } from 'vue'
import skull1 from '../assets/skuull1.jpg'
import skull2 from '../assets/skull2.jpg'

const currentSkull = ref(skull1)

function switchSkull() {
  currentSkull.value = currentSkull.value === skull1 ? skull2 : skull1
}
const nombre = ref("");
</script>

<template>
  <button class="btn-primary" @click="switchSkull">Switch skull</button>

  <div class="skull">
    <img :src="currentSkull" alt="Skull Image" />
  </div>
  <p><code>currentSkull.value = currentSkull.value === skull1 ? skull2 : skull1</code></p>
  <p>Se lee así: “si currentSkull es skull1, ponle skull2; si no, ponle skull1”..</p>
    <div>
  
  </div>
  <div>
  <input v-model="nombre" placeholder="Escribe tu nombre" />
  <p>Hola, {{ nombre || "visitante" }}</p>
  <p>>Si no escribes nada, se mostrará "visitante".</p>
  <p>v-model: Esta directiva permite crear un modelo de datos bidireccional entre un elemento HTML concreto y una variable de Vue. ¿Qué significa esto? Significa que podemos sincronizar el contenido de una variable con el contenido que tenga un elemento HTML  input </p>
  </div>
</template>

<style scoped>
.comp-skull {
  width: 300px;
  margin:auto;
} 
.skull img {
  width: 20%;
  height: auto;
  display: block;
  margin: auto;
}
.texto {
  text-align: center;
  font-family: Arial, sans-serif;
  font-size: 16px;
  color: #f20808;
}  
</style>