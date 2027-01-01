## De qué va esta unidad

Es la unidad de entrada. No hay cuentas: hay que entender las palabras básicas de la programación y cómo es un programa en C por dentro. Tiene cuatro partes:

- 1. Qué es programar, los tipos de lenguajes y quién los traduce (compilador e intérprete).
- 2. Los pasos para hacer un programa y cómo se dibuja un algoritmo.
- 3. El lenguaje C: su historia, las funciones y sus «piezas» (palabras clave, identificadores…).
- 4. Cómo es un programa en C, con tres ejemplos.

> En el examen: solo tenemos 1 examen oficial registrado de esta asignatura (el 13502). De sus 30 preguntas, 4 son de esta unidad: qué hace el compilador, qué significa el rectángulo en un diagrama de flujo, qué es una secuencia de acciones y cómo son los lenguajes de alto nivel.

> Recuerda: ese examen no tiene plantilla oficial; las respuestas salen de la hoja del examen. Las 4 de esta unidad las he comprobado con el temario.

## 1. Qué es programar

Un ordenador, por sí solo, es un montón de piezas electrónicas que no hacen nada. Lo que le hace funcionar son los programas.

- Programa: una lista de instrucciones, en orden, que el ordenador entiende y ejecuta.
- Programar: escribir esa lista.

Casi todos los programas hacen lo mismo en tres pasos:

- 1. Piden datos (entrada): teclas, el mando de la consola, un número…
- 2. Hacen cálculos con esos datos (proceso).
- 3. Devuelven un resultado (salida): un movimiento en el juego, una carta escrita, un número.

### Algoritmo

Un algoritmo es la lista de pasos, finita y ordenada, para resolver un problema de forma general. No depende de ningún ordenador ni de ningún lenguaje.

Ejemplo de la vida diaria: abrir una puerta.

- 1. Coger la llave.
- 2. Meterla en la cerradura.
- 3. Girar hasta el tope.
- 4. Empujar la puerta.
- 5. Sacar la llave.

Esos pasos valen para cualquier puerta con cerradura: son el algoritmo. Pero cada puerta necesita su llave concreta. La llave sería el lenguaje de programación: la forma de decírselo a ese ordenador en concreto.

> En el examen: «un programa se compone de una secuencia de acciones» quiere decir que las acciones se ejecutan en un orden fijado al programar. 1 vez (13502).

## 2. Los tipos de lenguajes

![Los tres tipos de lenguajes](img/lp-ud1-niveles.svg)

### Lenguaje máquina

- Está escrito en binario: solo ceros y unos (por ejemplo 0110 1001 1010 1011).
- Es el único que entiende directamente el procesador.
- Cambia de un ordenador a otro.
- Es muy difícil para una persona.

### Lenguaje ensamblador (bajo nivel)

- Cambia los ceros y unos por palabras cortas en inglés llamadas nemotécnicos. Ejemplo: ADD A,B,C significa «suma lo que hay en A y en B, y guárdalo en C».
- Es más fácil que el binario, pero el procesador no lo entiende: hay que traducirlo a máquina.
- Sigue dependiendo de cada máquina.

### Lenguajes de alto nivel

- Están pensados para que las personas los entiendan fácilmente.
- Son portables: independientes de la máquina. El mismo programa sirve en ordenadores distintos.
- Ejemplos: Fortran, COBOL, Pascal, C, C++, Visual Basic, Java, Python, Perl.
- También hay que traducirlos a lenguaje máquina.

> En el examen: «Los lenguajes de alto nivel, como C…» son independientes de la máquina. 1 vez (13502).

> Ojo: las trampas de esa pregunta. No nacieron antes que el lenguaje máquina (fueron los últimos). No se escriben en ceros y unos (ese es el máquina). Y no todos usan compilador: algunos usan intérprete.

## 3. Compiladores e intérpretes

Tú escribes en alto nivel, pero el ordenador solo entiende máquina. Alguien tiene que traducir. Hay dos tipos de traductores:

![Compilador e intérprete](img/lp-ud1-compilacion.svg)

### Compilador

- Traduce el programa entero de alto nivel (programa fuente) a lenguaje máquina.
- Antes de traducir, busca los errores y te avisa.
- Cuando no hay errores, crea el programa objeto.
- El programa objeto todavía no se puede ejecutar: el enlazador lo convierte en el programa ejecutable.

### Intérprete

- Traduce y ejecuta las instrucciones una a una, en orden.
- Se usaba mucho en los primeros ordenadores porque gastaba menos memoria.
- Hoy se usa más el compilador: avisa de los errores y el programa final va más rápido.

> En el examen: «La función del compilador es traducir un programa…» de lenguaje de alto nivel a lenguaje máquina. 1 vez (13502). Las trampas cambian el orden (de máquina a alto nivel) o ponen ensamblador.

## 4. Los pasos para hacer un programa

![Las 7 fases en orden](img/lp-ud1-fases.svg)

- 1. Análisis del problema: entender qué tiene que hacer el programa, según lo que pide el cliente.
- 2. Diseño del algoritmo: escribir los pasos. No depende del lenguaje ni del ordenador. Se hace con diagramas de flujo o pseudocódigo.
- 3. Codificación: escribir el algoritmo en un lenguaje de alto nivel, por ejemplo C. Sale el programa fuente.
- 4. Compilación: traducir y corregir los errores de compilación. Sale el programa objeto.
- 5. Ejecución, verificación y depuración: probarlo con muchos datos distintos y quitar los errores.
- 6. Documentación: escribir qué se ha hecho y cómo. Sin esto, nadie (ni tú dentro de un tiempo) entiende el programa.
- 7. Mantenimiento: revisarlo, actualizarlo y corregirlo cuando haga falta.

> Ojo: en el resumen del temario, mantenimiento sale antes que documentación. En la lista principal el orden es el de arriba: 6 documentación y 7 mantenimiento.

> Ojo: en la fase 4 el temario dice que el programa objeto ya es el programa «entendible por el procesador». Pero en el apartado del compilador explica que todavía falta el enlazador para tener el ejecutable. Quédate con esto último.

## 5. Cómo se dibuja un algoritmo

Hay dos herramientas.

### Diagrama de flujo

Es un dibujo con símbolos unidos por flechas. Cada símbolo significa una cosa:

![Símbolos del diagrama de flujo](img/lp-ud1-simbolos.svg)

- Flecha: el sentido en que se van haciendo las acciones.
- Rectángulo: un proceso o acción (por ejemplo, area = PI·radio·radio).
- Paralelogramo: una entrada de datos (leer).
- Rombo: una decisión, una pregunta con sí o no.
- Óvalo o rectángulo redondeado: el inicio y el final.
- Documento (rectángulo con el borde de abajo ondulado): una salida.

> En el examen: «En los diagramas de flujo, el rectángulo expresa…» proceso o acción que realizar. 1 vez (13502). Las trampas: salida (documento), decisión (rombo) y entrada (paralelogramo).

### Pseudocódigo

Es el algoritmo escrito con palabras parecidas a las de un lenguaje de programación, pero en castellano: leer, escribir, hacer, si… entonces, mientras…

Ejemplo:

- Leer radio
- Hacer area = 3,1415 · radio · radio
- Escribir area

Cuando el algoritmo está en pseudocódigo, pasarlo a C es fácil.

## 6. Cómo tiene que ser un buen programa

Seis características:

- 1. Integridad: los cálculos son correctos y resuelven el problema entero. Es lo más importante.
- 2. Claridad: se lee fácil. Otra persona puede seguir trabajando en él sin romperlo.
- 3. Sencillez: no tiene más líneas ni más variables de las necesarias.
- 4. Eficiencia: gasta poco tiempo y pocos recursos (memoria, disco, red). Pero nunca a costa de la claridad.
- 5. Modularidad: está dividido en partes (funciones), cada una con una tarea.
- 6. Generalidad: sirve para casos más amplios. Ejemplo: un programa que suma enteros se puede ampliar para sumar decimales, y luego para restar, multiplicar y dividir.

> Recuerda: el temario prefiere un código sencillo y claro aunque sea un poco menos eficiente.

## 7. El lenguaje C

- Es un lenguaje de alto nivel y de uso general.
- Nació en los años setenta en los laboratorios Bell, unido al sistema operativo Unix.
- Lo creó Dennis Ritchie, a partir de dos lenguajes anteriores, BCPL y B.
- En 1978 Brian Kernighan y Dennis Ritchie publicaron el libro «The C programming language», con la definición completa.
- Como salieron versiones distintas que no eran compatibles, el instituto de estándares americano (ANSI) creó el comité X3J11 para fijar un C estándar.
- En los años ochenta, Bjarne Stroustrup creó C++ (también en Bell), basado en C y con programación orientada a objetos.
- En el año 2000 Microsoft sacó C#.

> Ojo: el resumen del temario dice que C lo crearon Kernighan y Ritchie. En el desarrollo dice que el creador es Ritchie y que Kernighan escribió el libro con él en 1978.

### Programación estructurada: las 3 reglas de C

- 1. Diseño modular: el programa se divide en partes (módulos). Hay un módulo principal que va pasando el control a los demás.
- 2. Diseño descendente (top-down): se diseña primero lo general y luego se va bajando a las partes pequeñas. Para cada parte se pregunta: ¿qué hace? y ¿cómo lo hace?
- 3. Solo tres estructuras de control: secuencia, selección y repetición. Se ven en las unidades siguientes.

## 8. Las funciones

Un programa en C grande se divide en funciones: trozos pequeños, cada uno con una tarea concreta. La función principal se llama main y es la que arranca el programa.

- Una función puede llamarse muchas veces y desde otros programas.
- Una función solo usa sus propios datos: lo que le pasan (argumentos) y sus variables internas.

Con una función se hacen tres cosas:

- 1. Llamada: usarla, con su nombre y sus datos entre paréntesis. Ejemplo: potencia(x, y).
- 2. Definición: la cabecera (tipo que devuelve, nombre, parámetros con su tipo) y el código entre llaves.
- 3. Declaración: avisar antes de usarla, con la primera línea de la definición. Se pueden quitar los nombres de los parámetros, pero no sus tipos. Ejemplo: double potencia(double, double);

Palabras que hay que saber:

- Argumentos o parámetros: los datos que le pasas. En potencia(x, y) son x e y.
- Valor de retorno: el resultado que devuelve, con la sentencia return.
- void: la función no devuelve nada.

Ejemplo de definición:

- double potencia (double base, double exp)
- {
-    double resultado;
-    resultado = …;
-    return resultado;
- }

La primera palabra, double, es el tipo de lo que devuelve (un número con decimales). base y exp ya se declaran en la cabecera; resultado hay que declararlo dentro.

### La función main

- Todo programa en C tiene una, y solo una.
- Es la primera que se ejecuta.
- Se escribe int main() porque devuelve un número entero: 0 si todo fue bien y otro número si hubo un error.

> Ojo: en el temario aparece «int main» sin los paréntesis. Lo correcto es int main().

## 9. Las piezas de C (componentes sintácticos)

- Palabras clave: palabras reservadas que no puedes usar como nombres. Ejemplos: int, float, double, char, if, else, for, while, do, return, switch, void, const.
- Identificadores: los nombres que tú pones a variables y funciones.
- Constantes: valores que no cambian, como 3,1415.
- Cadenas de caracteres: texto entre comillas, como "Hola".
- Operadores: signos para operar.
- Separadores: espacios, tabuladores y saltos de línea. Solo ayudan a leer.
- Comentarios: explicaciones entre /* y */. El compilador no los lee.

> Ojo: el temario dice primero que hay seis tipos (palabras clave, identificadores, constantes, cadenas, operadores y separadores) y en el resumen cambia las cadenas por los comentarios. Aprende todos.

### Reglas para los identificadores

- Solo letras, números y el guion bajo _.
- Nunca empiezan por un número. 2nota está mal; nota2 está bien.
- Sin espacios ni signos como * ; +.
- Mayúsculas y minúsculas cuentan: BASE, Base y base son tres nombres distintos.
- Como máximo 31 caracteres.

### Tipos de constantes

- Numéricas: 20, 3.1415.
- Carácter: un solo carácter entre apóstrofes, como 'a'.
- Cadena: texto entre comillas, como "hola".
- Simbólicas: un nombre que vale siempre lo mismo, como PI con #define PI 3.1415.

### Operadores

- Aritméticos: + − * / y % (el resto de la división; 17 % 5 = 2).
- Asignación: = += −= *= /=.
- Relacionales (comparan): == igual, != distinto, < > <= >=.
- Lógicos: && (y), || (o), ! (no).

> Ojo: = guarda un valor; == compara. Para preguntar si x e y valen lo mismo se escribe if (x == y). Es de la UD2, pero cae (1 vez en el 13502).

## 10. Cómo se compila un programa en C

- 1. Escribes el programa fuente en un archivo que acaba en .c.
- 2. El preprocesador lo prepara: mete otros archivos (#include) y cambia los símbolos (#define). Esto solo existe en C.
- 3. El compilador lo traduce a máquina: sale un archivo .obj (programa objeto).
- 4. El enlazador (montaje o lincado) le añade el código de las librerías: sale el ejecutable, llamado a.out.
- 5. El cargador del sistema operativo lo pone en memoria y la CPU lo ejecuta.

## 11. Estructura de un programa en C

![Las partes de un programa en C](img/lp-ud1-estructura.svg)

- 1. Directivas del preprocesador: empiezan por # y no llevan punto y coma. Las más usadas: #include (mete un archivo, como stdio.h, que trae printf y scanf) y #define (ejemplo: #define TAM 20 cambia TAM por 20 en todo el programa).
- 2. Declaraciones globales: variables y prototipos de funciones antes de main; las ven todas las funciones.
- 3. La función main().
- 4. Las funciones del programador.
- 5. Los comentarios.

> Ojo: el temario llama «corchetes» a { }. Se llaman llaves. Los corchetes son [ ].

### Ejemplo 1: mostrar un mensaje

- #include <stdio.h>
- /* programa de bienvenida */
- int main ( )
- {
- printf("Bienvenido a la asignatura de Laboratorio de Programación");
- return 0;
- }

Qué hace cada línea:

- #include <stdio.h>: trae printf. Los signos < > indican que es de la biblioteca estándar.
- La línea entre /* */ es un comentario.
- int main ( ): aquí empieza el programa.
- printf(…): escribe en pantalla el texto entre comillas. \n sería un salto de línea.
- return 0: termina sin errores.
- Cada instrucción acaba en punto y coma.

### Ejemplo 2: área de un círculo

El programa pide el radio y calcula el área.

- float radio, area; → crea dos variables con decimales.
- printf("Introduce el radio del círculo: "); → pide el dato.
- scanf("%f", &radio); → lee el número del teclado y lo guarda en radio. El & indica la dirección de memoria de la variable.
- area=PI*radio*radio; → calcula.
- printf("El área del círculo es: %f", area); → escribe el resultado. %f es el sitio donde va un número con decimales.

Con números: si escribes radio = 2:

$ area = 3,1415·2·2 :: área igual a tres coma uno cuatro uno cinco por dos por dos

$ 3,1415·4 = 12,566 :: tres coma uno cuatro uno cinco por cuatro, doce coma cinco seis seis

### Ejemplo 3: lo mismo con una función

- Se declara antes de main: float circulo (float radio);
- En main se llama: area = circulo(radio);
- Después de main se define: dentro calcula PI*radio*radio y lo devuelve con return resultado.

Es el mismo cálculo, pero separado en una función. Eso es la modularidad.

## 12. Resumen: lo más importante

- 1. Programa = lista ordenada de instrucciones. Algoritmo = pasos generales, finitos y ordenados.
- 2. Tres lenguajes: máquina (0 y 1), ensamblador (nemotécnicos), alto nivel (portable).
- 3. Compilador: traduce todo y avisa de errores → objeto → enlazador → ejecutable. Intérprete: traduce y ejecuta línea a línea.
- 4. Siete fases: análisis, algoritmo, codificación, compilación, ejecución y depuración, documentación, mantenimiento.
- 5. Diagrama de flujo: rectángulo = proceso; rombo = decisión; paralelogramo = entrada; óvalo = inicio y fin.
- 6. C: Dennis Ritchie, laboratorios Bell, años setenta; libro con Kernighan en 1978; estándar ANSI.
- 7. Todo programa en C tiene una única main(), que es la que empieza.

> En el examen: en el único examen oficial registrado caen unas 4 preguntas de esta unidad de 30. Son de teoría: compilador, símbolos del diagrama, secuencia y lenguajes de alto nivel.
