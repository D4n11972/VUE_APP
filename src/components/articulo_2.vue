<script setup>
// Aquí va tu lógica JavaScript
// Variables, funciones, imports...
</script>

<template>
  <div class="container">
    <h1>Estructura de carpetas de Vue</h1>
    <p>
      La estructura de carpetas de un proyecto Vue puede variar dependiendo de
      las características que hayamos seleccionado al crear el proyecto, pero en
      general, la estructura básica es la siguiente:
    </p>
    <p>
      Ten en cuenta que algunos archivos son ficheros ocultos (.eslintrc.js,
      .prettierrc.js, .gitignore y otros).
    </p>

    <h2>Carpetas y archivos principales</h2>
    <p>
      A continuación, se describen las carpetas y archivos principales (estos
      archivos siempre serán públicos y cualquier usuario podrá acceder a ellos)
      que se encuentran en un proyecto Vue:
    </p>
    <ul>
      <li>
        <strong>index.html:</strong> Archivo HTML principal de la página o
        aplicación. donde se inicializa la aplicación Vue y se monta en el DOM.
      </li>
      <li>
        <strong>node_modules:</strong> Carpeta donde se guardan todas las
        dependencias del proyecto.
      </li>
      <li>
        <strong>public:</strong> Carpeta donde se guardan los archivos estáticos
        del proyecto, como imágenes, fuentes, etc.
      </li>
      <li>
        <strong>src:</strong> Carpeta donde se guarda todo el código fuente del
        proyecto. Dentro siempre vamos a encontrar los archivos originales sin
        procesar, y en esta carpeta encontramos:
      </li>
      <ul>
        <li>
          <strong>assets:</strong> Carpeta donde se guardan los archivos
          estáticos que se van a utilizar en el código fuente, como imágenes,
          fuentes, etc.
        </li>
        <li>
          <strong>components:</strong> En ella colocaremos los componentes .vue
          que iremos creando durante nuestro proyecto. Los componentes .vue son
          archivos que contienen el HTML, CSS y Javascript que está relacionado
          con una determinada parte de la página,
        </li>
        <li>
          <strong>App.vue:</strong> El componente raíz de la aplicación, desde
          donde se irán cargando los demás componentes muy similar a un .html
          que incluye 3 etiquetas HTML especiales: template, script y style.
        </li>
        <li>
          <strong>main.js:</strong> Archivo principal de JavaScript donde se
          inicializa la aplicación Vue y se monta en el DOM.
        </li>
      </ul>
      <li>
        <strong>router:</strong> Carpeta donde se guardan los archivos de
        configuración del enrutador de Vue (si hemos elegido utilizar Vue Router
        en nuestra aplicación) para crear rutas. En su interior tendremos un
        archivo index.js que nos permite navegar entre diferentes páginas de la
        aplicación.
      </li>
      <li>
        <strong>dist:</strong> Carpeta donde se guardan los archivos compilados
        de la aplicación.
      </li>
      <li>
        <strong>package.json:</strong> Los ficheros package.json y
        package-lock.json son los que utiliza NPM para crear y gestionar una
        aplicación o proyecto y sus dependencias.
      </li>
      <li>
        <strong>vite.config.js:</strong> Archivo de configuración de Vite, el
        bundler que se utiliza para compilar y servir la aplicación.
      </li>
      <li>
        <strong>README.md:</strong> Archivo de documentación del proyecto.
      </li>
    </ul>
    <p>
      Esta estructura de carpetas es la que se genera por defecto al crear un
      proyecto Vue con el comando <strong>npm init vue@latest</strong>, pero
      podemos modificarla según nuestras necesidades.
    </p>
  </div>
</template>

<style scoped>
/* Mismos estilos que articulo_1.vue */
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
