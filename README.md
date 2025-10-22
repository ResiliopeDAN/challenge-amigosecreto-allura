# 🎁 Sorteador de Amigo Secreto

¡Hola! Hice esta pequeña página web para facilitar los sorteos del Amigo Secreto. Simplemente añades los nombres de tus amigos y la página elige uno al azar. ¡Fácil, rápido y sin trampas!

![Captura de la aplicación](Capturas/Sorteo_amigos.png)

### ¿Qué hace esta app?

* Puedes escribir los nombres de tus amigos y añadirlos a una lista.
* No te deja añadir nombres en blanco ni repetir nombres.
* Con el botón de sortear, elige un nombre al azar entre todos los participantes.
* Ves la lista de amigos y el resultado en la misma pantalla.

![Captura de la aplicación](Capturas/Lista_amigos.png)

### ¿Con qué está hecho?

Este es un proyecto súper sencillo, hecho con las tres tecnologías clásicas de la web:

* **HTML**: Para el esqueleto de la página.
* **CSS**: Para que se vea bonito.
* **JavaScript**: Para toda la magia y la lógica del sorteo.

### Validación:

Asimismo, esta pequeña aplicación incluye funciones de validación que evitan escribir nombres repetidos o en blanco.

Al intentar registrar un nombre repetido:
![Captura de la aplicación](Capturas/Mismo_nombre.png)

Al intentar registrar de forma vacía.
    ![Captura de la aplicación](Capturas/Nombre_vacio.png)


### ¿Cómo lo uso?

¡Es muy fácil! No necesitas instalar nada.

1.  Descarga los tres archivos (`index.html`, `style.css` y `app.js`).
2.  Ponlos todos juntos en una misma carpeta.
3.  Haz doble clic en el archivo `index.html` y se abrirá en tu navegador.

Forma alternativa.
1. Instalar el plugin de LiveServer en VisualStudioCode
2. Una vez instalado darle anticlic al documento index.html y seleccionar la opción Abrir con OpenLiveServer.
3. Se abrirá una ventana de navegador mostrando el contenido del archivo HTML junto con el estilo css y la funcionalidad de JavaScript del archivo app.js


¡Y ya está! Esta pequeña aplicación esta lista para usarla y compartirla.

### Pruebas automatizadas

Si quieres comprobar el comportamiento de la lógica desde la terminal, ahora puedes ejecutar los test unitarios incluidos en el proyecto. Solo necesitas [Node.js 18](https://nodejs.org/) o superior.

```bash
npm test
```

El comando utiliza el *test runner* nativo de Node (`node --test`) para verificar los flujos principales: adición de nombres, validaciones, actualización del DOM y sorteo del ganador.
