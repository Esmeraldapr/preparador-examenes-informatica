## Lo más importante de esta clase

Es la última clase del curso (miércoles 9-dic, porque el martes fue festivo). El profe contó qué puede caer en el examen y resolvió dos dudas: la propagación de errores y el trapecio.

> Recuerda: el examen no va a ser más difícil que los tests de evaluación continua. No busca «pillar» a nadie.

## Cómo es el examen

- Todo tipo test. No hay preguntas de desarrollo.
- 5 preguntas por cada tema.
- De cada tema, unas 2 o 3 de teoría y el resto de cuentas.
- La nota la corrige el sistema solo. El profe no la puede tocar: un 3,9 se queda en 3,9.

> Ojo: el profe aconseja no ir «al 4 justo». Mejor responder todo lo que sepas, porque un fallo de última hora deja la nota en 3 y pico.

## Cómo hacerlo el día del examen

- Primero responde lo que sabes y avanza.
- Si te atascas en una, déjala para el final.
- Atascarse pone nerviosa y eso arrastra al resto del examen.
- Lee bien cada pregunta.

## La calculadora

- Científica y no programable. Mejor que no sea gráfica.
- En el examen presencial vale la calculadora física.
- Se permite papel y boli para las cuentas.
- De verdad solo hace falta en el tema 6. Hasta el tema 6 los resultados salen sencillos.

> Ojo: el profe dijo que calcular un límite probando 100, 1000, 10 000 no es el método. Vale para comprobar, pero hay que saber simplificar, racionalizar y usar L'Hôpital.

## Qué puede caer, tema a tema

### Temas 1 a 4

- Límites, derivadas e integrales: algunas de teoría y otras de cuentas.
- Una función con varias preguntas: cuántas asíntotas tiene, el límite en el infinito, dónde está el máximo o el mínimo, la derivada en un punto y la integral para el área en un intervalo.
- Las funciones son como las del cuadernillo y las del foro. Algunas eran de otros años.
- No va a caer «lo más raro del mundo»: nada de cosas muy locas.

### Tema 5 (varias variables)

- Sobre todo: derivadas parciales, gradiente, hessiano y si un punto es máximo, mínimo o punto de silla. Con funciones sencillas.
- De límites, alguna pregunta de teoría: límites iterados y direccionales. Si coinciden, eso no asegura que el límite exista.
- No va a caer un límite complicado de dos variables.

### Tema 6 (métodos numéricos)

- Seguro un ejercicio de propagación lineal de errores.
- Error absoluto, error relativo y tipos de errores.
- Bisección y Newton-Raphson: hacer 2 o 3 iteraciones.
- Integración: rectángulos y trapecio («puede que entre, sí»).
- Derivada numérica: puede caer.
- Nada de métodos complicados ni interpolaciones complicadas.

> En el examen: si la solución tiene 4 decimales, haz las cuentas con 5. Así el redondeo cae en la opción buena.

## Qué repasar estos días (lo que dijo el profe)

- Los tests no evaluables de cada unidad.
- El cuadernillo de problemas: entender qué te pide cada uno.

## Propagación de errores: siempre con derivadas

### El ejemplo de la clase

Volumen V = a²·h.

a = 1 ± 0,05 m.

h = 2 ± 0,05 m.

### Paso 1. Derivada respecto a a (h quieta)

$ ∂V/∂a = 2·a·h :: la derivada de V respecto a a es dos por a por h

2·1·2 = 4

### Paso 2. Derivada respecto a h (a quieta)

$ ∂V/∂h = a² :: la derivada de V respecto a h es a al cuadrado

1² = 1

### Paso 3. Cada derivada por su error, y se suman

$ ΔV = |∂V/∂a|·Δa + |∂V/∂h|·Δh :: el error de V es la derivada respecto a a por el error de a, más la derivada respecto a h por el error de h

4·0,05 = 0,2

1·0,05 = 0,05

0,2 + 0,05 = 0,25 m³

### Paso 4. Error relativo

V = 1²·2 = 2

0,25 / 2 = 0,125

> Ojo: si una derivada sale con signo menos (por ejemplo en v = d/t), se pone en positivo. Los errores siempre se suman.

### ¿Y el atajo?

Una compañera lo hizo así: 2·0,05/1 + 0,05/2 = 0,125, y le coincidía. El profe dijo que en productos y potencias funciona, pero que hay que acostumbrarse a hacerlo con derivadas.

Con una raíz el atajo no vale. Su ejemplo: la altura de un cohete h = K·√t.

$ Δh = K / (2·√t) · Δt :: el error de la altura es K partido por dos raíz de t, por el error de t

Con K = 10 y t = 4 ± 0,1:

10 / (2·2) = 2,5

2,5 · 0,1 = 0,25

> Recuerda: las fórmulas de volúmenes y áreas raras (un cono, por ejemplo) te las dan en el examen.

## El trapecio, con el ejemplo del profe

f(x) = 4 − x², entre −2 y 2, con h = 1.

Los puntos son −2, −1, 0, 1 y 2.

### Paso 1. Los valores

f(−2) = 4 − 4 = 0

f(−1) = 4 − 1 = 3

f(0) = 4 − 0 = 4

f(1) = 4 − 1 = 3

f(2) = 4 − 4 = 0

### Paso 2. Rectángulos con la altura del principio

![Rectángulos con la altura del principio de cada trozo](img/cal-clase10-rect-inicio.svg)

0 + 3 + 4 + 3 = 10

1 · 10 = 10

### Paso 3. Rectángulos con la altura del final

![Rectángulos con la altura del final de cada trozo](img/cal-clase10-rect-final.svg)

3 + 4 + 3 + 0 = 10

1 · 10 = 10

### Paso 4. El trapecio

El profe lo explicó así: los rectángulos de un lado se quedan cortos y los del otro se pasan. El trapecio une cada dos puntos con una recta (interpolación lineal), y eso es la media de los dos.

![Trapecios: cada dos puntos unidos con una recta](img/cal-clase10-trapecio.svg)

$ T = (R_principio + R_final) / 2 :: el trapecio es la media de los dos rectángulos

(10 + 10) / 2 = 10

Con la fórmula sale lo mismo:

$ T = (h/2)·(f(a) + 2·f(x_1) + … + 2·f(x_(n−1)) + f(b)) :: hache medios por el primero, más dos veces los de en medio, más el último

0 + 2·3 + 2·4 + 2·3 + 0 = 20

(1/2) · 20 = 10

### Paso 5. Comparar con el valor exacto

∫ de −2 a 2 de (4 − x²) dx = 32/3 ≈ 10,67

Error del trapecio: |10 − 10,67| = 0,67

> Ojo: aquí los dos rectángulos dan lo mismo porque la parábola es simétrica. En otras funciones no: con x³ − 2 entre 2 y 4 salen 42,75 y 70,75, y el trapecio es 56,75.

> En el examen: el trapecio cayó como teoría en el oficial 2512770 («qué método usa la interpolación lineal»). Con cuentas no está en los exámenes registrados, pero el profe dijo que puede entrar.

### Simpson (solo la idea)

Une los puntos con parábolas. El profe dijo que es «más elaborado» para hacerlo en un examen.

## Practica lo de esta clase

> En el examen: 11 preguntas de práctica con los ejemplos de esta clase (rectángulos, trapecio, propagación con derivadas, derivada numérica). Son creadas, no oficiales.
