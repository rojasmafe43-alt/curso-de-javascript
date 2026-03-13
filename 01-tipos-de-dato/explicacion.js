// Este es un comentario de una sola línea

/*
Este es un comentario
de varias líneas
*/
//console.log("hola fernanda");

function mostrarTipoDato(variable) {
    console.log(`El tipo de dato de ${variable} es:`, typeof variable);
}

console.log("Tipo de dato: number");

let edad = 30;
mostrarTipoDato(edad);
let decimal = 3.14;
mostrarTipoDato(decimal);
let negativo = -7;
mostrarTipoDato(negativo);
let grande = 1e6;       // 1,000,000 (notacion cientifica)
mostrarTipoDato(grande);
let hex = 0xFF;          // 255 (hexadecimal)
mostrarTipoDato(hex);
let binario = 0b1010;    // 10 (binario)
mostrarTipoDato(binario);

console.log("Tipo de dato: string");

let nombre = "Fernanda";
mostrarTipoDato(nombre);
let saludo = 'Que pasa perrito?';
mostrarTipoDato(saludo);
let frase = `El resultado es: ${2 + 2}`;
mostrarTipoDato(frase);

console.log(`${nombre} tiene ${edad} años y su saludo es: "${saludo}"`);
console.log(`${nombre} tiene ${nombre.length} caracteres`);
console.log(`${nombre} empieza con la letra "${nombre[0]}" y tiene ${nombre.length} caracteres`);

console.log("Tipo de dato: boolean");

let esMayorDeEdad = false;
mostrarTipoDato(esMayorDeEdad);
let tieneLicencia = false;
mostrarTipoDato(tieneLicencia);

if(esMayorDeEdad)   {
    console.log(`${nombre} es mayor de edad.`);
} else {
    console.log(`${nombre} no es mayor de edad.`);
}






