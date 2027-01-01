## De qué va esta unidad

Es la unidad de entrada de la asignatura. Tiene tres partes:

- 1. La historia: las personas que inventaron la informática.
- 2. Las piezas de un ordenador: CPU, memoria y periféricos.
- 3. Los modelos: la máquina de Turing, la arquitectura Von Neumann y la arquitectura Harvard.

> En el examen: de esta unidad caen 5 preguntas por examen, casi siempre las 5 primeras. En los 5 exámenes oficiales que tenemos registrados han caído 25 preguntas. Lo que más se repite es la diferencia entre Von Neumann y Harvard (en 9 de las 25) y la definición de algoritmo (3 veces).

> Recuerda: es una unidad de teoría. No hay cuentas. Se aprueba sabiendo quién hizo qué y para qué sirve cada pieza.

## Los padres de la computación

![Los padres de la computación, en orden](img/etc-ud1-pioneros.svg)

Sin estas personas no existiría el ordenador. Cada una aportó una pieza.

### Charles Babbage (1791-1871)

Muchos le llaman el padre de la informática. Dibujó los planos de una máquina que funcionaba como un ordenador actual, aunque mucho más sencilla. Nunca llegó a construirla ni a verla construida. Pero puso las bases teóricas del ordenador.

> En el examen: «¿Quién fue considerado por muchos el padre de la informática por crear los bocetos funcionales de un computador actual?» Charles Babbage. 1 vez (2403150).

### Ada Lovelace (1815-1852)

Era hija del escritor Lord Byron. Se la considera la primera programadora de la historia. Escribió instrucciones para controlar la máquina de Babbage. Demostró que las tarjetas perforadas se podían preparar para repetir tareas de forma ordenada. Murió con solo 36 años.

> Ojo: el temario dice que escribió esas instrucciones «en 1892». Es una errata: Ada murió en 1852. Fue hacia 1843.

> En el examen: «¿Quién creó una serie de instrucciones rutinarias para controlar la máquina diferencial de Charles Babbage…?» Ada Lovelace. 1 vez (2503530).

### Alan Turing (1912-1954)

Matemático genial. Creó uno de los primeros ordenadores electrónicos programables y trabajó en los algoritmos, que son los pasos que sigue un ordenador para hacer su tarea. Descifró los códigos secretos alemanes en la Segunda Guerra Mundial y así salvó miles de vidas. Inventó la máquina de Turing, que veremos más abajo.

> En el examen: «¿Quién creó uno de los primeros computadores electrónicos programables del mundo y trabajó en los algoritmos informáticos?» Alan Turing. 1 vez (2304650).

### John von Neumann (1903-1957)

Da nombre a la arquitectura Von Neumann: los datos y las instrucciones se guardan en la misma memoria. Casi todos los ordenadores de hoy siguen esta idea.

### John Atanasoff (1903-1995)

Creó el ABC, el primer ordenador electrónico digital del mundo, y lo construyó de verdad. Con él se empezó a hablar de bits.

> Recuerda: bit viene de binary digit, dígito binario. Es la unidad más pequeña de información: un 0 o un 1.

### Los Laboratorios Bell

Tres investigadores, John Bardeen, Walter Brattain y William Shockley, cambiaron las enormes válvulas de vacío por un objeto diminuto: el transistor. Los ordenadores pasaron a pesar menos, ocupar menos y gastar menos, y así pudieron llegar a las casas. Ganaron el Premio Nobel de Física en 1956.

### Grace Murray Hopper (1906-1992)

Científica y militar estadounidense (llegó a contralmirante). Fue la primera programadora del ordenador Mark I y creó el primer compilador para un lenguaje de programación. Sus amigos la llamaban «Amazing Grace».

> Recuerda: un truco para no mezclarlos. Babbage = los planos. Ada = el primer programa. Turing = los algoritmos y su máquina. Von Neumann = una sola memoria. Atanasoff = el ABC y los bits. Bell = el transistor. Hopper = el compilador.

## Las piezas de un ordenador

![Las piezas de un ordenador y hacia dónde va la información](img/etc-ud1-componentes.svg)

El hardware es la parte física del ordenador: todo lo que se puede tocar. No solo lo tienen los ordenadores: también los móviles, las cámaras o las máquinas de una fábrica.

En esta asignatura se estudia cada pieza por lo que hace, no por cómo se fabrica.

Un ordenador tiene 5 bloques:

- Procesar: la CPU.
- Guardar: las memorias.
- Meter datos: periféricos de entrada (E).
- Sacar datos: periféricos de salida (S).
- Meter y sacar: periféricos mixtos o de entrada/salida (E/S).

### La CPU (unidad central de procesamiento)

Es la pieza más importante. Es como el cerebro: interpreta y ejecuta las instrucciones, y hace los cálculos con los datos. Hoy esa función la hace el microprocesador, por eso «CPU» y «microprocesador» se usan como si fueran lo mismo. Intel y AMD son los fabricantes más conocidos.

Se fabrican sobre obleas de silicio, en salas sin nada de polvo: una sola mota puede estropear un chip.

> Recuerda: la ley de Moore (1965) dice que cada dos años se duplica la capacidad de los microprocesadores. Por eso la potencia de los ordenadores crece de forma exponencial.

### Un ejemplo con números de la ley de Moore

Si un procesador tiene una capacidad de 1 y se duplica cada 2 años:

- A los 2 años: 1 × 2 = 2
- A los 4 años: 2 × 2 = 4
- A los 6 años: 4 × 2 = 8
- A los 10 años: 8 × 2 × 2 = 32

En 10 años, 32 veces más. Eso es crecer de forma exponencial.

> En el examen: «¿Qué indica la ley de Moore?» Que cada dos años se duplica la capacidad de los microprocesadores. 1 vez (2211632).

### La memoria

Es la pieza que guarda datos, durante un rato o para siempre. Trabaja siempre junto a la CPU. Se estudia a fondo en la UD6. De momento, una primera clasificación:

- RAM (random access memory): se borra cuando se apaga. Es la memoria con la que trabaja el ordenador mientras usa programas y datos.
- ROM (read-only memory): solo se puede leer y no se borra al apagar. Guarda, por ejemplo, lo que hace falta para arrancar.

> Recuerda: RAM se borra, ROM no. «ROM» empieza como «Rompe nada»: no se pierde al apagar.

### Los periféricos

Son las piezas de hardware que se conectan a la CPU. Hay tres tipos:

- De entrada: meten información. Teclado, ratón, escáner, micrófono.
- De salida: sacan la información hacia ti. Monitor, impresora, altavoces.
- De entrada/salida o de almacenamiento: intercambian información y la guardan para siempre. Disco duro, DVD, pendrive.

### Los tipos de almacenamiento

- Magnético: fue el primero. Graba imantando una superficie. Disquete, disco duro y cinta magnética (se usa para copias de seguridad grandes).
- Óptico: un láser hace marcas diminutas en un disco y lee la luz que rebota. CD, DVD y Blu-ray.
- Memoria flash: aguanta golpes y gasta poco. Pendrive, tarjeta de memoria y disco SSD.

> Ojo: el disco SSD es memoria flash, no magnética. El disco duro de toda la vida sí es magnético. Es una trampa fácil.

## Definiciones que hay que saber

Antes de los modelos, unas definiciones que caen en el examen tal cual:

- Computador: un sistema al que le das datos y te devuelve resultados que resuelven un problema. Su objetivo es resolver problemas, y para eso usa programas.
- Programa: una secuencia de instrucciones que resuelven determinados problemas.
- Información: un conjunto de datos que nos da algún conocimiento nuevo. En informática viaja en forma de señales.
- Modelo: una representación abstracta, conceptual, gráfica, física o matemática de fenómenos, sistemas o procesos, para analizarlos, describirlos, explicarlos, simularlos y predecirlos.
- Algoritmo: un conjunto ordenado de pasos sencillos que resuelven un problema.
- Problema matemático: una afirmación de la que hay que decidir si es verdadera o falsa.
- Autómata: una máquina teórica, que no hace falta construir. Lee instrucciones en forma de símbolos y cambia de estado según lo que lee.

### Un ejemplo de algoritmo: hacer un colacao

- 1. Calentar la leche.
- 2. Echar dos cucharadas de cacao.
- 3. Remover.

Son pasos sencillos y en orden. Si cambias el orden (remover antes de echar el cacao), ya no funciona. Eso es un algoritmo.

> En el examen: «¿Cómo se denomina el conjunto ordenado de pasos sencillos que nos ayudan a resolver un problema?» Algoritmo. 3 veces (2211630, 2403150 y 2503530).

> En el examen: «Un programa es…» Una secuencia de instrucciones que resuelven determinados problemas planteados. 1 vez (2211632).

> En el examen: «Un modelo, en el sentido científico del término, es…» Una representación abstracta, conceptual o gráfica, física o matemática… 1 vez (2304650).

## La máquina de Turing

![Las partes de la máquina de Turing](img/etc-ud1-turing.svg)

### Para qué se inventó

El matemático Hilbert se preguntó: ¿se puede saber siempre si un problema matemático tiene solución? Para responder, Turing ideó su «máquina de computación lógica», la que hoy llamamos máquina de Turing.

Fíjate bien en el matiz: no se inventó para encontrar un método sencillo de resolver cualquier problema. Se inventó para decidir si siempre existe solución, o si hay problemas que no se pueden resolver nunca.

> Ojo: esta es la trampa que más sale de la máquina de Turing. La frase «se definió para responder si podemos encontrar un método sencillo para descubrir la solución de cualquier problema» es FALSA.

> En el examen: «Indica la opción falsa con respecto a la máquina de Turing.» La falsa es que se definió para encontrar un método sencillo para resolver cualquier problema. 1 vez (2211632).

### Sus tres partes

- Memoria: una cinta infinita dividida en celdas. En cada celda hay un símbolo, por ejemplo un 0 o un 1. Ese conjunto de símbolos es el alfabeto de la máquina. Guarda los datos de entrada, los de salida y los pasos intermedios. Tiene que ser infinita porque no se sabe cuántos pasos hará falta.
- Cabezal de lectura y escritura: hace 4 cosas. Se mueve una celda a la derecha, se mueve una celda a la izquierda, lee la celda y escribe un símbolo en ella.
- Autómata móvil (el procesador): tiene dos partes. El registro de estado guarda en qué estado está la máquina. La tabla de acción dice qué hacer en cada momento: qué escribir, hacia dónde moverse y a qué estado pasar. Es todo el programa de la máquina.

### Un ejemplo sencillo

La máquina está en el estado «A» y el cabezal lee un 0. La tabla de acción dice: «si estás en A y lees 0, escribe 1, muévete a la derecha y pasa al estado B». La máquina lo hace:

- Escribe: el 0 se cambia por un 1.
- Se mueve: una celda a la derecha.
- Cambia: ahora está en el estado B.

Y así, paso a paso, hasta terminar.

### El parecido con un ordenador de hoy

- El cabezal (leer, escribir y borrar) se parece al hardware.
- El autómata móvil (las instrucciones y el registro de estado) se parece al software.
- La diferencia: la memoria de un ordenador no es infinita. La cinta de Turing sí.

> En el examen: «Se puede encontrar una analogía entre una máquina de Turing y un ordenador moderno; se puede identificar…» Las instrucciones y el registro de estado con el software. 2 veces (2403150 y 2503530).

> Ojo: la trampa es decir que el cabezal es el software, o que la cinta es el procesador. Cabezal = hardware. Instrucciones y registro de estado = software.

## La arquitectura Von Neumann

![Arquitectura Von Neumann: una sola memoria para todo](img/etc-ud1-von-neumann.svg)

En 1945, Von Neumann propuso un modelo con una sola memoria principal donde se guardan a la vez los datos y las instrucciones. A esa memoria se llega por un único sistema de buses: el bus de datos, el de direcciones y el de control.

Hoy se usa para describir los lenguajes de programación normales y es la base de casi todos los ordenadores.

### Sus piezas

- Memoria principal: guarda los datos y los programas. Va conectada a la CPU por el sistema de buses único.
- CPU: lee la instrucción de la memoria, la interpreta y la ejecuta. Por dentro tiene:
- Unidad de control: lee y escribe en la memoria principal.
- ALU (unidad aritmético-lógica): hace las operaciones con los datos.
- Registros: memorias muy pequeñas que usa la ALU. El contador de programa es un registro especial que dice qué instrucción se está ejecutando.
- Entrada/salida: trae y lleva datos a los periféricos.

> Recuerda: la unidad de control LEE y ESCRIBE en la memoria. La ALU HACE LAS CUENTAS. Son las dos preguntas de piezas que han caído.

> En el examen: «¿Qué componente de la arquitectura Von Neumann se encarga de realizar operaciones con los datos?» La ALU. 2 veces (2211632 y 2304650).

> En el examen: «¿Qué componente de la arquitectura de Von Neumann se encarga de leer y escribir sobre la memoria principal?» La unidad de control. 1 vez (2211630).

> En el examen: «¿Qué modelo se usa hoy día para describir los lenguajes de programación convencionales y es la base de prácticamente todos los modelos de ordenadores?» La arquitectura de Von Neumann. 1 vez (2211630).

### Lo bueno y lo malo del bus único

Con un solo camino (bus) para datos e instrucciones, la CPU no puede leer una instrucción y un dato a la vez: tiene que esperar. Es la característica más incómoda del modelo.

Pero ese mismo bus único también es una ventaja: como solo hay un cableado, es muy fácil conectar memoria externa con muy poco hardware extra.

> Ojo: la MISMA característica (un solo bus para datos e instrucciones) sale en el examen como «lo más incómodo» y como «una ventaja». Las dos veces la respuesta es la misma.

> En el examen: «¿Cuál es una de las características más incómodas de la arquitectura Von Neumann?» Tener un solo bus para datos e instrucciones. 1 vez (2503530).

> En el examen: «¿Qué característica de la arquitectura Von Neumann se puede ver como una ventaja, ya que facilita la conexión de memoria externa…?» Tener un solo bus para datos e instrucciones. 2 veces (2304650 y 2403150).

## La arquitectura Harvard

![Arquitectura Harvard: dos memorias con dos caminos](img/etc-ud1-harvard.svg)

Convivió con la de Von Neumann. La diferencia es la memoria: Harvard tiene DOS memorias, una para los datos y otra para los programas (las instrucciones). Su nombre viene del ordenador Harvard Mark I, que a su vez se basaba en la máquina de Babbage.

Como cada memoria tiene su propio camino, la CPU puede leer una instrucción y a la vez leer o escribir un dato. Por eso es más rápida.

Aun así, la mayoría de los ordenadores de hoy usan la misma memoria para datos e instrucciones (Von Neumann).

> Recuerda: la caché es una memoria pequeña y rápida que se pone entre la CPU y la RAM para que todo vaya más deprisa.

> En el examen: «¿Cuántas memorias posee la arquitectura Harvard?» Dos: una para los datos y otra para los programas. 1 vez (2211630).

> En el examen: «¿Dónde radica la principal diferencia entre la arquitectura Harvard y la arquitectura Von Neumann?» En la memoria. 3 veces (2211630, 2403150 y 2503530).

## Von Neumann contra Harvard

Esta comparación es lo que más cae de la unidad. Apréndetela por filas:

- Memoria. Von Neumann: una sola memoria (las instrucciones y los datos suelen ir en cachés separadas para ir más rápido). Harvard: datos y programas en memorias distintas, con subsistemas distintos.
- Velocidad. Von Neumann: más lenta. Harvard: más rápida y más estable.
- Dónde se usa. Von Neumann: en los PC; es lenta pero flexible. Harvard: en supercomputadoras, microcontroladores y sistemas embebidos.
- Coste. Von Neumann: más barata, porque ahorra líneas de entrada/salida. Harvard: más cara, porque gasta muchas líneas de entrada/salida del procesador.

> Recuerda: Harvard «gana» en velocidad y estabilidad. Von Neumann «gana» en precio, flexibilidad y en estar en los PC.

> En el examen: «Indica la opción falsa con respecto a la arquitectura Harvard.» La falsa: «Es la más utilizada en los PC. Es lenta pero flexible» (eso es Von Neumann). 1 vez (2304650).

> En el examen: «De las diferencias entre Harvard y Von Neumann, indica la opción falsa.» La falsa: «Von Neumann presenta una arquitectura más estable que Harvard» (es al revés). 1 vez (2211632).

> Ojo: en las preguntas de «opción falsa» suelen cambiar de sitio una característica: ponen algo de Harvard como si fuera de Von Neumann, o al revés. Repasa fila por fila a cuál pertenece cada cosa.

## Resumen

- Historia: Babbage (planos), Ada Lovelace (primer programa), Turing (algoritmos y su máquina), Von Neumann (una sola memoria), Atanasoff (ABC y bits), Laboratorios Bell (transistor) y Grace Hopper (compilador).
- Piezas: CPU (procesa), memoria (RAM se borra, ROM no) y periféricos (entrada, salida y entrada/salida).
- Máquina de Turing: cinta infinita + cabezal + autómata (registro de estado y tabla de acción). Se inventó para saber si todo problema tiene solución.
- Von Neumann: una memoria y un bus para todo. Más lenta, barata y la de los PC.
- Harvard: dos memorias (datos y programas). Más rápida y estable, más cara. Microcontroladores y sistemas embebidos.

> En el examen: si solo te da tiempo a repasar una cosa, que sea la tabla de Von Neumann contra Harvard. Ha salido en 9 de las 25 preguntas de esta unidad.
