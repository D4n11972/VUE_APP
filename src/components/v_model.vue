<script setup>
import { ref } from "vue";
const texto_vmodel = ref("v-model: Esta directiva permite crear un modelo de datos bidireccional entre un elemento HTML concreto y una variable de Vue. ¿Qué significa esto? Significa que podemos sincronizar el contenido de una variable con el contenido que tenga un elemento HTML  input, textarea, select, checkbox o radio. v-model: Se puede usar con input, textarea, select, checkbox y radio. Se puede usar con cualquier tipo de input, como text, password, email, number,etc");
const texto = ref("");
const suscrito = ref(false);      // checkbox → booleano
const plan = ref("basico");       // radio / select → string
const cantidad = ref(0);          // con .number → número
</script>

<template>
    <div class="texto">
    <h2>Ejemplo de v-model</h2>
    <p>{{ texto_vmodel }}</p>
    </div>
 
  <textarea v-model="texto" placeholder="Escribe algo"></textarea>

  <label>
    <input type="checkbox" v-model="suscrito" />
    Recibir novedades: {{ suscrito ? "sí" : "no" }}
  </label>

  <input type="radio" value="basico" v-model="plan" />
  <input type="radio" value="premium" v-model="plan" />
  <p>Plan elegido: {{ plan }}</p>

  <select v-model="plan">
    <option value="basico">Básico</option>
    <option value="premium">Premium</option>
  </select>

  <input type="number" v-model.number="cantidad" />
</template>
<style scoped>
.texto {
  text-align: center;
  font-family: Arial, sans-serif;
  font-size: 16px;
  color: #f20808;
}  
</style>