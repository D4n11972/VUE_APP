<script setup>
// Aquí va tu lógica JavaScript
// Variables, funciones, imports...
</script>

<template>
  <div class="container">
    <h1>¿Qué es un componente?</h1>
    <p>
      Un componente en Vue.js es una unidad reutilizable de código que encapsula
      la lógica, el estilo y la presentación de una parte específica de la
      interfaz de usuario. Los componentes permiten dividir una aplicación
      compleja en partes más pequeñas y manejables, facilitando el mantenimiento
      y la colaboración en el desarrollo.
    </p>
    <h2>Características de los componentes</h2>
    <ul>
      <li>
        <strong>Reutilizables:</strong> Los componentes pueden ser utilizados en
        diferentes partes de la aplicación, lo que reduce la duplicación de
        código.
      </li>
      <li>
        <strong>Encapsulados:</strong> Cada componente tiene su propio estado y
        lógica, lo que evita conflictos con otros componentes.
      </li>
      <li>
        <strong>Composición:</strong> Los componentes pueden contener otros
        componentes, lo que permite construir interfaces complejas a partir de
        componentes más simples.
      </li>
      <li>
        <strong>Props y eventos:</strong> Los componentes pueden recibir datos a
        través de propiedades (props) y comunicarse con otros componentes
        mediante eventos.
      </li>
    </ul>
    <h2>Componentes</h2>
    <p>
      Los componentes nos permiten organizar tres aspectos fundamentales en el
      Front-end (facilitando su reutilización en aplicaciones o componentes más
      grandes):
    </p>
    <ul>
      <li><strong>HTML:</strong> La estructura de la interfaz de usuario.</li>
      <li>
        <strong>CSS:</strong> Los estilos que definen la apariencia visual.
      </li>
      <li>
        <strong>JavaScript:</strong> La lógica y el comportamiento del
        componente.
      </li>
    </ul>
    <p>
      Los componentes se encuentran en la carpeta
      <strong>components</strong> dentro de la carpeta <strong>src</strong> de
      nuestro proyecto. Cada componente se define en un archivo .vue y puede ser
      importado y utilizado en otros componentes o en la aplicación principal.
      Podremos reutilizarlo en secciones de nuestro sitio o aplicación web,
      <strong>referenciando a su nombre mediante una etiqueta HTML.</strong>
    </p>
    <code>&lt;nombre-componente&gt; &lt;/nombre-componente&gt;</code>
    <p>
      La etiqueta >&lt;nombre-componente&gt; no es una etiqueta HTML real, por
      lo que el framework interpreta que debe existir un componente nombre-componente
      (con su código HTML, CSS y Javascript), lo importa y lo cambia por el
      código del componente.
    </p>
    <h2>Estructura de un componente</h2>
    <p>Un componente en Vue.js tiene tres partes principales: HTML, CSS y JavaScript.</p>
    <code style="text-align: left;">
      &lt;template&gt;<br>
        &lt;!-- Aquí va el HTML del componente --&gt;<br>
      &lt;/template&gt;<br>
      <br>
      &lt;script&gt;<br>
        // Aquí va la lógica JavaScript del componente<br>
      &lt;/script&gt;<br>
      <br>
      &lt;style scoped&gt;<br>
        /* Aquí van los estilos CSS del componente */<br>
      &lt;/style&gt;<br>
    </code>
    <p>
     Como comentamos, las diferentes tecnologías se incluyen por defecto en el mismo archivo .vue, pero si prefieres tenerlo en archivos separados, puedes hacerlo de la siguiente forma:
    </p>
    <code style="text-align: left;">
      &lt;template src="./nombre-componente.html"&gt;&lt;/template&gt;<br>
      <br>
      &lt;script src="./nombre-componente.js"&gt;&lt;/script&gt;<br>
      <br>
      &lt;style scoped src="./nombre-componente.css"&gt;&lt;/style&gt;<br>
    </code>
    <p>
      En este caso, el HTML, CSS y JavaScript del componente se encuentran en archivos separados, pero siguen formando parte del mismo componente.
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
