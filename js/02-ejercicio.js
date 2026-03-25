//Crear un script que solicite al usuario mediante un prompt el nombre de ciudades y 
// almacenarlas en un arreglo, cuando el usuario selecciona cancelar se debe mostrar el 
// arreglo generado, luego realizar las siguientes acciones:

//Mostrar la longitud del arreglo.
//Mostrar en el documento web los ítems de las posiciones primera, tercera y última.
//Añade en última posición la ciudad de París.
//Escribe por pantalla el elemento que ocupa la segunda posición.
//Sustituye el elemento que ocupa la segunda posición por la ciudad de 'Barcelona'.

const ciudades = [];

while(true){

let ciudad = prompt("ingrese el nombre de cinco ciudades: ");



if (ciudad === null ){
break;

}

if ( ciudad.trim() !== "" ){
    
ciudades.push(ciudad)
}

if (ciudades.length >= 5){
    break;
}

}


console.log("Ciudades ingresadas:", ciudades);

//Mostrar la longitud del arreglo.

document.writeln("En el arreglo tiene: " + ciudades.length + " ciudad/es");

//Mostrar en el documento web los ítems de las posiciones primera, tercera y última.

document.writeln("En la primer pocision se encuentra: " + ciudades[0]);
document.writeln("En la tercer pocision se encuentra: " + ciudades [2]);
document.writeln("En la quinta pocision se encuentra:" + ciudades [4]);