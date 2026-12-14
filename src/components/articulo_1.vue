<script setup>
// Aquí va tu lógica JavaScript
// Variables, funciones, imports...
</script>

<template>
  <div class="container">
    <h1>¿Qué es Vue?</h1>
    <p>
      <strong
        >Vue es un framework progresivo para construir interfaces de
        usuario.</strong
      >
      Fue creado por Evan You en 2014 y es uno de los frameworks JavaScript más
      populares del mundo, junto con React y Angular.
    </p>
    <h2>¿Qué es un framework?</h2>
    <p>
      Un framework es un conjunto de herramientas y bibliotecas que proporcionan
      una estructura básica para desarrollar aplicaciones software.
    </p>
    <h2>Creando un nuevo proyecto</h2>
    <p>
      Para crear un nuevo proyecto solo tenemos que colocarnos en la carpeta
      donde guardaremos todos nuestros proyectos y escribir el comando<strong>
        npm init vue@latest</strong
      >, seguido del nombre de la carpeta de nuestro proyecto, por ejemplo,
      vue-folder:
    </p>
    <code>npm init vue@latest vue-folder</code>
    <p>
      Esto instalará el paquete create-vue, una especie de asistente que se
      encargará de crear la estructura de carpetas del proyecto de vue y dejarlo
      listo para empezar, dependiendo de las características que queramos
      instalar.
    </p>
    <ul>
      <li><strong>TypeScript</strong></li>
      <li><strong>JSX</strong></li>
      <li>
        <strong>Router:</strong> Recomemndado. Para que Vue que pueda moverse
        entre diferentes páginas.
      </li>
      <li>
        <strong>Pinia:</strong> Recomemndado. Para gestionar el estado de la
        aplicación.
      </li>
      <li>
        <strong>Vitest:</strong> Recomemndado. Útil para comprobar nuestro
        código.
      </li>
      <li><strong>E2E</strong> Testing</li>
      <li><strong>Linter</strong> / Formatter</li>
    </ul>
    <p>
      Una vez que hayamos seleccionado las características que queremos
      instalar, el asistente nos preguntará si queremos instalar las
      dependencias, a lo que responderemos que sí. Una vez que se hayan
      instalado las dependencias, ya podremos abrir nuestro proyecto en Visual
      Studio Code, y ya podremos empezar a trabajar
    </p>
    <h2>Comenzar el proyecto</h2>
    <p>
      Para comenzar a trabajar en nuestro proyecto, primero debemos abrir la
      terminal de Visual Studio Code y escribir el comando
      <strong>cd</strong> seguido del nombre de la carpeta de nuestro proyecto,
      por ejemplo:
    </p>
    <code>cd vue-folder</code>
    <p>
      Esto nos permitirá entrar en la carpeta de nuestro proyecto y empezar a
      trabajar en él. Una vez que estemos dentro de la carpeta de nuestro
      proyecto, podremos abrirlo en Visual Code y empezar a trabajar en él.
    </p>
    <h2>Ejecutando el proyecto</h2>
    <p>
      Para ejecutar el proyecto, primero debemos abrir la terminal de Visual
      Studio Code y escribir el comando <strong>npm run dev</strong>, lo que nos
      permitirá ejecutar nuestro proyecto en un servidor local. Una vez que se
      haya ejecutado el comando, nos aparecerá un mensaje con la dirección del
      servidor local, que normalmente es
      <strong>http://localhost:5173/</strong>. Al abrir esta dirección en
      nuestro navegador, podremos ver nuestra aplicación de Vue en
      funcionamiento.
    </p>
    <code>npm run dev</code>
    <p>
      Si queremos detener el servidor, solo tenemos que volver a la terminal y
      presionar <strong>Ctrl + C</strong>, lo que detendrá el servidor y nos
      permitirá volver a la terminal para ejecutar otros comandos.
    </p>
    <p>Tareas NPM:</p>
    <ul>
      <li>
        <strong>npm run dev:</strong> Ejecuta el proyecto en un servidor local.
      </li>
      <li>
        <strong>npm run build:</strong> Compila el proyecto para producción.
      </li>
      <li>
        <strong>npm run preview:</strong> Previsualiza el proyecto compilado
        para producción.
      </li>
      <li>
        <strong>npm run test:unit</strong> Ejecuta las pruebas unitarias del proyecto. Con el framework de testing Vitest.
      </li>
      <li>
        <strong>npm run format</strong> Ejecuta Prettier para formatear y organizar el código de nuestro proyecto.
      </li>
    </ul>
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  color: #333333;
  font-family: "Nunito Sans", Arial, sans-serif;
  margin: 0 auto;
  background-color: #f5f5f5;
  padding: 20px;
}
h1 {
  color: #687f97;
  font-weight: bold;
  text-align: center;
  font-family: "Nunito Sans", Arial, sans-serif;
  font-size: 40px;
  margin-bottom: 20px;
  line-height: 1.2;
}
h2 {
  color: #687f97;
  font-weight: bold;
  text-align: left;
  font-family: "Nunito Sans", Arial, sans-serif;
  font-size: 30px;
  margin-bottom: 20px;
  margin-top: 20px;
}
p {
  text-align: justify;
  font-family: "Nunito Sans", Arial, sans-serif;
  font-size: 18px;
  line-height: 1.5;
}
ul {
  list-style-type: disc;
  text-align: left;
  padding-left: 40px;
}
li {
  line-height: 1.5;
}
</style>
