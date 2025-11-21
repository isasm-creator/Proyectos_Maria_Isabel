// comentario en JavaScript de corto contenido

console.log( 'Hola mundo desde script.js')



// Declarando una variable... el texto se escribe entre comillas
var nombre = 'Maria Isabel'
nombre = 'Isa'

const rut = '11.111.111-1'
//rut= '22.222.222-2' // no se puede reasignar valor a una const


 var clasificaChile = false
 var clasificaBrasil = true
 console.log(typeof clasificaChile)
// typeof para saber de que tipo de dato es una variable

// tipo de dato number
var edad = 25
console.log(typeof edad)

//tipo de dato apellido es  string
 var apellido = 'soto'
 console.log(typeof apellido)

 // Tipo de dato object
 var auto = {
    marca: 'suzuki',
    modelo: 'alto',
    anio: '2013',
 }
 var otroauto = {
    marca: 'mercedes benz',
    modelo: 'A320',
    anio: '2015',
 }
 console.log(typeof auto)


// t

var esViernes = false
var esFinDeSemana = false

console.log('Es viernes o fin de semana')
console.log(esViernes || esFinDeSemana)

let x = true;
let y = false;

console.log(!(x || y)); // false
console.log(!x && !y); // false → mismos resultados

console.log(!(x && y)); // true
console.log(!x || !y); // true → mismos resultados


// sentencias condicionales
// IF / ELSE
// Permiteen ejecutar codigo  

// IF simple
console.log('___ If simple___')

var promedio = 4
if(promedio )
    // si esque se cumple la condición 
// se ejecutara el codigo de aca adentro
console.log('aprobado')

// if.. ELSE
// si la condión es true -- ejecutar bloque if
// si la condición no se cumple(false) -- ejecuta bloque ELSE

var edad_usuario = 20
if (edad_usuario)
    console.log('aprobado')

function sumar(valor1, valor2, valor3){
   return valor1 + valor2 + valor3;
}

var resultado = sumar(10,20,30);
console.log(resultado);






