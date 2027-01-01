## De qué va esta unidad

Esta unidad enseña a trabajar con sistemas de ecuaciones y con matrices. Tiene cuatro partes:

- 1. Los sistemas de ecuaciones y sus tres tipos.
- 2. Cómo resolverlos (método de Gauss).
- 3. Las matrices: operaciones, determinante e inversa.
- 4. Cómo saber de qué tipo es un sistema usando rangos (teorema de Rouché-Frobenius).

> En el examen: tenemos 7 exámenes oficiales registrados. De esta unidad caen unas 5 preguntas por examen, casi siempre las 5 primeras. En el modelo «1 EXAMEN» (5 exámenes) las 5 primeras son siempre las mismas: tipos de sistemas, sistema con parámetro m, despejar X, clasificar un sistema y matriz inversa 2×2.

> Recuerda: esto es lo que hay en los registros. No es una garantía, pero el patrón se repite mucho.

## 1. Qué es una ecuación lineal

Una ecuación es lineal cuando las incógnitas (x, y, z…) cumplen dos cosas:

- 1. Están elevadas a 1 (nada de x², ni raíces, ni x en un denominador).
- 2. No se multiplican entre ellas (nada de x·y).

Ejemplos:

- 2x + 3y = 7 → sí es lineal.
- 3x − 4xy + 20 = 0 → no es lineal, porque aparece x·y.
- x² + y = 1 → no es lineal, porque aparece x².

Una solución es un conjunto de números que, al ponerlos en lugar de las letras, hacen que la igualdad se cumpla.

Ejemplo: en 2x + 3y = 7 probamos x = 2, y = 1.

$ 2·2 + 3·1 = 4 + 3 = 7 :: dos por dos más tres por uno es cuatro más tres, igual a siete

Sale 7, así que x = 2, y = 1 es una solución.

> En el examen: «¿3x − 4xy + 20 = 0 es lineal?» No, porque x e y aparecen multiplicadas. 1 vez (13782_2019).

## 2. Sistemas de ecuaciones: los 3 tipos

Un sistema es un grupo de ecuaciones que tienen que cumplirse a la vez. Según cuántas soluciones tenga, hay tres tipos:

![Los tres tipos de sistemas, dibujados como rectas](img/md-ud1-tipos-sistemas.svg)

- SCD (compatible determinado): tiene una única solución. En el dibujo, las dos rectas se cortan en un punto.
- SCI (compatible indeterminado): tiene infinitas soluciones. Las dos rectas son la misma recta.
- SI (incompatible): no tiene ninguna solución. Las rectas son paralelas y nunca se cortan.

> Ojo: no existe un sistema lineal con exactamente dos soluciones. O tiene una, o infinitas, o ninguna. Esta es la trampa favorita del examen.

> En el examen: la definición de los tipos ha caído en los 7 de 7 exámenes registrados. Formas en que la preguntan: «Un sistema con infinitas soluciones es…» (SCI), «Un sistema incompatible…» (no tiene solución), «Un sistema con dos únicas soluciones…» (no es posible), «Un SCD…» (tiene una única solución).

### Truco para sistemas de 2 ecuaciones y 2 incógnitas

Escribimos el sistema así:

$ a_1·x + b_1·y = c_1 :: a uno por x más b uno por y igual a c uno

$ a_2·x + b_2·y = c_2 :: a dos por x más b dos por y igual a c dos

Comparamos las divisiones de arriba entre abajo:

- Si a1/a2 es distinto de b1/b2 → SCD (una solución).
- Si a1/a2 = b1/b2 = c1/c2 → SCI (es la misma ecuación multiplicada).
- Si a1/a2 = b1/b2 pero distinto de c1/c2 → SI (paralelas).

Ejemplo 1: 3x + y = 3 y x − 4y = 5.

$ a_1/a_2 = 3/1 = 3 :: tres entre uno es tres

$ b_1/b_2 = 1/(−4) = −0,25 :: uno entre menos cuatro es menos cero coma veinticinco

3 es distinto de −0,25 → SCD.

Ejemplo 2: −x + 3y = 3 y −2x + 6y = 5.

$ a_1/a_2 = (−1)/(−2) = 0,5 :: menos uno entre menos dos es cero coma cinco

$ b_1/b_2 = 3/6 = 0,5 :: tres entre seis es cero coma cinco

$ c_1/c_2 = 3/5 = 0,6 :: tres entre cinco es cero coma seis

Las dos primeras son iguales (0,5) pero la tercera no (0,6) → SI.

Ejemplo 3: 35x − 7y = 14 y 5x − y = 2.

$ 35/5 = 7 :: treinta y cinco entre cinco es siete

$ (−7)/(−1) = 7 :: menos siete entre menos uno es siete

$ 14/2 = 7 :: catorce entre dos es siete

Las tres dan 7 → SCI. La primera ecuación es la segunda multiplicada por 7.

> En el examen: clasificar un sistema concreto de 2×2 ha caído en los 7 de 7 exámenes (10 preguntas). Variantes: «¿qué ecuación forma con 2x − 3y = 16 un SCI?» (la misma multiplicada: −4x + 6y = −32), o «dos rectas paralelas son un…» (incompatible).

> Ojo: para el SCI hay que multiplicar también el número de la derecha. −4x + 6y = 32 NO vale: la izquierda está multiplicada por −2 pero el 16 no (daría −32). Ese sistema sería incompatible.

## 3. Resolver un sistema y método de Gauss

### Por reducción (2×2)

Ejemplo: 5x − 7y = 9 y 2x − y = 9.

Paso 1. Despejo y en la segunda:

$ y = 2x − 9 :: y igual a dos x menos nueve

Paso 2. Lo meto en la primera:

$ 5x − 7·(2x − 9) = 9 :: cinco x menos siete por dos x menos nueve igual a nueve

$ 5x − 14x + 63 = 9 :: cinco x menos catorce x más sesenta y tres igual a nueve

$ −9x = 9 − 63 = −54 :: menos nueve x igual a menos cincuenta y cuatro

$ x = −54/(−9) = 6 :: x igual a seis

Paso 3. Calculo y:

$ y = 2·6 − 9 = 3 :: y igual a doce menos nueve, igual a tres

Solución: x = 6, y = 3. Comprobación en la primera: 5·6 − 7·3 = 30 − 21 = 9. ✔

> En el examen: resolver un sistema 2×2: 1 vez (19390_2018). Truco: si tienes las opciones, mete cada una en las ecuaciones y mira cuál cumple las dos.

### Método de Gauss (3×3)

La idea: escribir el sistema como una tabla de números (la matriz ampliada) y hacer ceros por debajo de la diagonal. Al final queda una «escalera» y se resuelve de abajo arriba.

Se permiten tres movimientos con las filas (F1, F2, F3):

- 1. Cambiar dos filas de sitio.
- 2. Multiplicar una fila por un número que no sea 0.
- 3. Sumar a una fila otra fila multiplicada por un número (por ejemplo, F3 + F2).

Ejemplo (examen 1 EXAMEN (3)): ya tenemos

- F1: 4 2 2 | 0
- F2: 0 2 2 | 0
- F3: 0 −2 2 | 0

Paso 1. Hago F3 + F2 para quitar el −2:

$ 0 + 0 = 0 :: cero más cero, cero

$ −2 + 2 = 0 :: menos dos más dos, cero

$ 2 + 2 = 4 :: dos más dos, cuatro

$ 0 + 0 = 0 :: cero más cero, cero

La nueva F3 es 0 0 4 | 0, es decir 4z = 0.

Paso 2. De abajo arriba:

$ z = 0/4 = 0 :: z igual a cero

$ 2y + 2·0 = 0 → y = 0 :: dos y igual a cero, y igual a cero

$ 4x + 2·0 + 2·0 = 0 → x = 0 :: cuatro x igual a cero, x igual a cero

Solución: x = 0, y = 0, z = 0.

> En el examen: terminar un Gauss: 1 vez (1 EXAMEN (3)). Cuando todos los números de la derecha son 0 el sistema se llama homogéneo (apartado 9).

> Ojo: en el ejemplo 18 del temario pone «F3 + 8·F1» y debería ser «F3 + 8·F2». Y en el ejemplo 17 pone «sumar» cuando la operación es una resta (F1 − 2·F3).

## 4. Matrices: tipos y operaciones

Una matriz es una tabla de números con filas y columnas. Se dice su tamaño así: filas × columnas. Una matriz 2×3 tiene 2 filas y 3 columnas.

Cómo las escribimos aquí: fila a fila, separando las filas con punto y coma. (3 4; 2 3) es la matriz con primera fila 3 4 y segunda fila 2 3. En las preguntas de examen de la web sale como [[3, 4], [2, 3]], que es lo mismo.

Tipos que hay que reconocer:

- Cuadrada: mismas filas que columnas (2×2, 3×3…).
- Diagonal: cuadrada, y todo lo que no está en la diagonal principal vale 0.
- Identidad (I): diagonal con unos en la diagonal.
- Triangular superior: ceros por debajo de la diagonal.
- Triangular inferior: ceros por encima de la diagonal.
- Traspuesta (Aᵗ): cambiar filas por columnas.

### Suma y producto por un número

Para sumar, las dos matrices tienen que tener el mismo tamaño. Se suma cada casilla con la que está en el mismo sitio.

Ejemplo (13782_2019): la primera fila de A es (4, −2, 3) y la de B es (−1, 2, −3).

$ 4 + (−1) = 3 :: cuatro menos uno, tres

$ −2 + 2 = 0 :: menos dos más dos, cero

$ 3 + (−3) = 0 :: tres menos tres, cero

Haciendo todas las casillas, por encima de la diagonal salen ceros y por debajo no → el resultado es triangular inferior.

Para multiplicar por un número, se multiplica cada casilla por ese número: 2·(1 3) = (2 6).

### Producto de dos matrices: fila por columna

![Cómo se multiplica fila por columna](img/md-ud1-producto.svg)

Regla 1. Solo se puede si las columnas de la primera son iguales a las filas de la segunda.

Regla 2. El resultado tiene las filas de la primera y las columnas de la segunda.

Ejemplo del examen 19390_2018: A es 3×2 y B es 2×4.

- Columnas de A = 2 y filas de B = 2 → sí se puede.
- El resultado es 3×4.

Casilla de la fila 3, columna 2: fila 3 de A es (2, 3); columna 2 de B es (3, 4).

$ 2·3 + 3·4 = 6 + 12 = 18 :: dos por tres más tres por cuatro, seis más doce, dieciocho

> Ojo: A·B casi nunca es igual que B·A. El orden importa siempre.

> En el examen: multiplicar matrices: 1 vez (19390_2018); sumar y decir el tipo: 1 vez (13782_2019). Truco: no hagas todo; calcula una o dos casillas que sean distintas entre las opciones.

## 5. Determinantes

El determinante es un número que se saca de una matriz cuadrada. Se escribe entre barras: |A|. Sirve para saber si hay inversa y si un sistema tiene una única solución.

### Determinante 2×2

Diagonal principal menos la otra diagonal.

$ |a b; c d| = a·d − b·c :: determinante igual a a por d menos b por c

Ejemplo (test no evaluable): |2 3; 4 4|.

$ 2·4 = 8 :: dos por cuatro, ocho

$ 3·4 = 12 :: tres por cuatro, doce

$ 8 − 12 = −4 :: ocho menos doce, menos cuatro

### Determinante 3×3: regla de Sarrus

Se suman tres productos «hacia la derecha» y se restan tres «hacia la izquierda».

Ejemplo: A con filas (1, 2, 0), (0, 1, 3), (2, 0, 1).

Productos que suman:

$ 1·1·1 = 1 :: uno por uno por uno, uno

$ 2·3·2 = 12 :: dos por tres por dos, doce

$ 0·0·0 = 0 :: cero

Suman 1 + 12 + 0 = 13.

Productos que restan:

$ 0·1·2 = 0 :: cero por uno por dos, cero

$ 1·3·0 = 0 :: uno por tres por cero, cero

$ 2·0·1 = 0 :: dos por cero por uno, cero

Restan 0. El determinante es 13 − 0 = 13.

### Propiedades útiles

- Si una fila (o columna) es toda de ceros → el determinante vale 0.
- Si dos filas son iguales o proporcionales → vale 0.
- Si cambias dos filas de sitio → cambia el signo.
- Si multiplicas una fila por un número → el determinante queda multiplicado por ese número.
- |A·B| = |A|·|B| y |Aᵗ| = |A|.

> En el examen: calcular un determinante 2×2 ha caído en el test no evaluable (1 vez). En los oficiales no cae solo, pero se usa dentro de la inversa y de la clasificación de sistemas.

## 6. Matriz inversa

La inversa de A se escribe A⁻¹. Es la matriz que cumple A·A⁻¹ = I (la identidad). Solo existe si el determinante NO es 0.

### Truco rápido para 2×2

![Inversa de una matriz 2×2](img/md-ud1-inversa2x2.svg)

$ A^(−1) = 1/|A| · (d −b; −c a) :: la inversa es uno entre el determinante por la matriz d, menos b, menos c, a

Tres pasos:

- 1. Calcula el determinante.
- 2. Cambia de sitio los de la diagonal principal y cambia el signo a los otros dos.
- 3. Divide todo entre el determinante.

Ejemplo 1 (1 EXAMEN (1)): A = (3 4; 2 3).

$ |A| = 3·3 − 4·2 = 9 − 8 = 1 :: determinante, nueve menos ocho, uno

Cambio y giro: (3 −4; −2 3). Divido entre 1: se queda igual.

Ejemplo 2 (1 EXAMEN (6)): A = (1 −2; 1 1).

$ |A| = 1·1 − (−2)·1 = 1 + 2 = 3 :: uno más dos, tres

Cambio y giro: (1 2; −1 1). Divido entre 3:

$ A^(−1) = (1/3 2/3; −1/3 1/3) :: un tercio, dos tercios, menos un tercio, un tercio

Ejemplo 3 (test no evaluable): A = (3 0; 1 3). ¿Cuánto vale el elemento m11 de la inversa?

$ |A| = 3·3 − 0·1 = 9 :: nueve

Cambio y giro: (3 0; −1 3). El elemento m11 es el de arriba a la izquierda:

$ m_11 = 3/9 = 1/3 :: tres entre nueve, un tercio

### Para 3×3: por adjuntos o por Gauss

- Por adjuntos: se calcula el adjunto de cada casilla (determinante pequeño con su signo + − +), se traspone y se divide entre |A|.
- Por Gauss: se escribe (A | I) y se hacen movimientos de filas hasta que a la izquierda quede I; lo que queda a la derecha es A⁻¹.

> En el examen: inversa 2×2: 5 de 7 exámenes (todos los «1 EXAMEN»), más 1 vez en el test no evaluable. Truco: multiplica A por cada opción; la buena da la identidad.

## 7. Ecuaciones matriciales: despejar X

Con matrices no se puede dividir. Para quitar una matriz que multiplica, se multiplica por su inversa, por el mismo lado en que está.

![Despeje paso a paso](img/md-ud1-despeje.svg)

Reglas:

- Lo que suma o resta pasa al otro lado cambiando de signo (igual que con números).
- Si A está a la izquierda de X, se pone A⁻¹ a la izquierda en los dos lados.
- Si B está a la derecha de X, se pone B⁻¹ a la derecha en los dos lados.
- Si está B⁻¹, se quita multiplicando por B.

Otro ejemplo: A·X + B·X = C.

Paso 1. X está a la derecha en los dos sumandos; la saco como factor común por la derecha:

$ (A + B)·X = C :: A más B, por X, igual a C

Paso 2. Multiplico por (A + B)⁻¹ por la izquierda:

$ X = (A + B)^(−1)·C :: X igual a la inversa de A más B, por C

> Ojo: (A + B)⁻¹ NO es A⁻¹ + B⁻¹. Esa es la trampa de las opciones.

> En el examen: despejar X: 5 de 7 exámenes (todos los «1 EXAMEN») y en el Daypo. Formas: A·X·B⁻¹ − C = D, A·X·B − C = D, A·X + B·X = C, B·X − A·C = A·D.

## 8. Forma matricial, rango y Rouché-Frobenius

### Forma matricial

Todo sistema se puede escribir como A·X = B:

- A: la matriz de los números que acompañan a las letras (coeficientes), en su orden.
- X: la columna de incógnitas (x, y, z).
- B: la columna de los números de la derecha.
- M: la matriz ampliada, que es A con la columna B pegada al final.

Ejemplo (test no evaluable): 2x + y = 16 y −6x − 3y = −48.

$ (2 1; −6 −3)·(x; y) = (16; −48) :: la matriz dos uno, menos seis menos tres, por x y, igual a dieciséis, menos cuarenta y ocho

> En el examen: forma matricial: 1 vez (test no evaluable). Ojo con las opciones que cambian el orden de x e y o ponen las filas al revés.

### Rango

El rango de una matriz es el número de filas que quedan sin ser todo ceros después de hacer Gauss. Dicho de otra forma: cuántas filas «de verdad distintas» hay (que no salen de combinar las otras).

### Teorema de Rouché-Frobenius

![Rouché-Frobenius](img/md-ud1-rouche.svg)

Se calcula el rango de A y el de M, y se compara con n (el número de incógnitas):

- rango(A) = rango(M) = n → SCD.
- rango(A) = rango(M) menor que n → SCI.
- rango(A) menor que rango(M) → SI.

Atajo para sistemas cuadrados: si |A| no es 0, el rango es máximo y el sistema es SCD.

## 9. Sistemas con parámetro y sistemas homogéneos

### Con parámetro m

Ejemplo (1 EXAMEN (4) y (6)). Matriz ampliada:

- F1: 1 1 2 | 3
- F2: 0 0 1 | 2
- F3: 0 0 m−1 | 4

Paso 1. Rango de A (sin la última columna). La fila 3 de A es (0, 0, m−1), que es la fila 2 multiplicada por (m−1). Así que solo hay 2 filas distintas:

$ rango(A) = 2 :: el rango de A es dos

Paso 2. Rango de M. La fila 3 completa es (0, 0, m−1 | 4). Será la fila 2 multiplicada por (m−1) solo si también 4 = 2·(m−1):

$ 2·(m − 1) = 4 :: dos por m menos uno igual a cuatro

$ m − 1 = 2 :: m menos uno igual a dos

$ m = 3 :: m igual a tres

Paso 3. Conclusión con n = 3 incógnitas:

- Si m = 3: rango(A) = 2 = rango(M), menor que 3 → SCI.
- Si m no es 3: rango(M) = 3 y rango(A) = 2 → SI.

Ejemplo 2 (1 EXAMEN (5)): F3 es (0, 0, m−4 | 0).

- Si m = 4: la fila 3 es toda de ceros → rangos 2 y 2, menor que 3 → SCI.
- Si m no es 4: rangos 3 y 3 → SCD.

> En el examen: parámetro m: 3 de 7 exámenes. Truco: busca el valor de m que hace cero (o proporcional) la última fila, y prueba ese valor.

### Sistemas homogéneos

Son los que tienen todos los números de la derecha iguales a 0. Siempre tienen al menos la solución x = y = z = 0 (solución trivial), así que nunca son incompatibles:

- Si rango(A) = n → SCD (solo la solución 0, 0, 0).
- Si rango(A) menor que n → SCI (infinitas).

> Ojo: en el temario pone «n < rango(M)» para el SCI de un homogéneo. Es al revés: tiene que ser rango menor que n.

## 10. Resumen: lo que más cae

- 1. Tipos de sistemas (SCD, SCI, SI; dos soluciones no es posible): 7 de 7 exámenes.
- 2. Clasificar un sistema 2×2 concreto: 7 de 7 exámenes.
- 3. Despejar X en una ecuación matricial: 5 de 7.
- 4. Inversa de una matriz 2×2: 5 de 7.
- 5. Sistema con parámetro m: 3 de 7.
- 6. Una vez cada uno: Gauss, resolver 2×2, producto de matrices, suma y tipo de matriz, ecuación lineal, inecuaciones.

> En el examen: en el test no evaluable de la UD1 cayeron: determinante 2×2, elemento de la inversa, tipo de sistema, forma matricial y definición de incompatible.

> Recuerda: qué NO ha caído en los registros: determinantes 3×3 sueltos, inversas 3×3 y adjuntos. Se estudian por si acaso, pero lo primero es lo de la lista.
