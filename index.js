
const prompt = require("prompt-sync")();



// 1 Variables y tipos de datos

//ejercicio 1
let nombre = "Mario";
let edad = 37;
let esEstudiante = true;
//ejercicio 2
let sinValor;
let valorNulo = null;
console.log(sinValor);
console.log(valorNulo);

// 2 Ingreso de datos por teclado

//ejericio 1
let añoNacimientoUsuario = parseInt(prompt("Cual es tu año de nacimiento? ")) ;
let añoActual = 2025;
let edadUsuario = añoActual - añoNacimientoUsuario;
console.log(" tu edad es: " + edadUsuario);
//ejercicio 2
let num1= parseInt(prompt("Ingreesa el número 1: "));
let num2= parseInt(prompt("Ingreesa el número 2: "));
let suma = num1 + num2;
console.log("la suma de los dos número es: " + suma);

//Condicional if...... Tomar decisiones con if, else if, else.
//ejercicio 1

let añoNacimientoUsua = parseInt(prompt("Cual es tu edad? ")) ;
if (añoNacimientoUsua > 18){
    console.log("puedes entrar");
}else{
    console.log("No puedes entrar");
}

//ejercicio 2

let num3= parseInt(prompt(" digita un número: "));
if (num3 >0){
    console.log("Es positivo");
}else if(num3<0){
    console.log("Es negativo");
}else{
    console.log("Es cero");
}

// Bucle while .... repetir código mientras una condición sea verdadera

//ejercicio 1
let num4= parseInt(prompt(" digita un número: "));
contador1=1;
while(contador1<=num4){
    console.log(contador1);
    contador1++
}

//ejercicio 2

contraseña = 1234;
contraseñaIngresada= prompt("Ingresa la contraseña: ");

while(contraseñaIngresada != contraseña){
    console.log("Contraseña incorrecta");
    contraseñaIngresada= prompt("Ingresa la contraseña: ");
    if (contraseñaIngresada == contraseña){
        console.log("Contraseña correcta")
        break
    }
}

//5 Bucle for..... repetir código un número exacto de veces

//Ejercicio 1
//for (inicio; condición; actualización) {

//}

for(let i=1; i<=10; i++){
    console.log(i);
}

//Ejercicio 2 

let num5= parseInt(prompt(" digita un número: "));

for(let i=1; i<=10; i++){
    let tabla = i * num5;
    console.log(num5 + "*" + i +"="+ tabla);
}
