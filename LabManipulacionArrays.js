//! LABORATORIO
// Ejercicio 1: Calculadora de Propinas
//- Una app para calcular propinas en restaurantes.
//Crea una función calcularPropina(total, porcentaje) que reciba el total de la cuenta y el porcentaje de
//propina, y retorne el monto final a pagar (total + propina).

function calcularPropina (totalCuenta,porcentajePropina){
    propina = totalCuenta * porcentajePropina;
    montoFinalPagar= totalCuenta + propina;
    return montoFinalPagar;
};

let pago = calcularPropina(100000,0.19);
console.log(pago);

//Ejercicio 2: Validar Contraseña
//- Formulario de registro.
//Crea una función validarContraseña(contraseña) que retorne true si:
//- Tiene al menos 8 caracteres.
//- Incluye un número.
//- Incluye una mayúscula.
function validarContraseña(contraseña){
    let contadorNumeros = 0;
    let contadorMayusculas = 0;
    let Longitud = contraseña.length >= 8;

    for(let i = 0; i < contraseña.length; i++){
        let indice = contraseña[i];
        //verificación si es número
        if (indice >= "0" && indice <= "9"){ // cuando uno recorre una contraseña en javascript, cada posicion es un texto, no un número
            contadorNumeros = contadorNumeros + 1;
        }
        // Verificación si es mayúscula
        if (indice === indice.toUpperCase() && indice !== indice.toLowerCase()){           
                contadorMayusculas = contadorMayusculas + 1;       
        }
    }

    if (Longitud && contadorNumeros >= 1 && contadorMayusculas >= 1){
        return true;
    } else {
        return false;
    }
}

let validacion = validarContraseña("Mario123456");
console.log(validacion);

/*Ejercicio 3: Buscar Producto en Inventario
- Sistema de gestión de inventario.
Crea una función buscarProducto(nombre, inventario) que retorne el producto si existe, o null si no. El
inventario debería estar PREDEFINIDO
ejemplo:
const inventario = [
 { nombre: "Camisa", precio: 20 },
 { nombre: "Zapatos", precio: 50 }
];
*/

const inventario = [
    { nombre: "Camisa", precio: 20 },
    { nombre: "Zapatos", precio: 50 }
];

function buscarProducto(nombre, inventario) {
    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].nombre === nombre) {
            return inventario[i];  
        }
    }
    return null;
}


let buscar1=buscarProducto("Camisa", inventario);
console.log(buscar1); 
let buscar2=buscarProducto("pantaloneta", inventario);
console.log(buscar2);  

/*Ejercicio 4: Calcular Promedio de Notas
- Plataforma educativa.
Crea una función calcularPromedio(notas) que reciba un array de notas dado por el usuario
(separadas por comas) y retorne el promedio (redondeado a 2 decimales).*/



function calcularPromedio(notas) {
  if (typeof notas === "string") {
    notas = notas.split(","); // separar por comas
  }

  // Convertir cada elemento a número y limpiar espacios
  for (let i = 0; i < notas.length; i++) {
    // quitar espacios y convertir a número real
    notas[i] = parseFloat(String(notas[i]).trim());
    
  }

  // Una vez convertidos sumamos todas las notas y calculamos promedio
  let suma = 0;
  for (let j = 0; j < notas.length; j++) {
    suma = suma + notas[j];
  }

  let promedio = 0;
  if (notas.length > 0) {
    promedio = suma / notas.length;
  }

  // Redondea a 2 decimales y devuelve como número
  return Number(promedio.toFixed(2));
}


let pruebaPromedio = calcularPromedio("4.5, 3, 5, 4,4.9,3.5")
console.log(pruebaPromedio);  
