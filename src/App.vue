<script setup>
import CompMenu from './components/comp_menu.vue'
import CompCabecera from './components/comp_cabecera.vue'
</script>

<template>
  <CompCabecera />
  <CompMenu />
  <!-- El enrutador dibuja aquí el componente de la ruta actual -->
  <router-view />
</template>
