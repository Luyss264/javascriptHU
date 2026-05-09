let name = prompt("Cual es tu nombre") // Abre una ventanita para que el usuario escriba su nombre.
let age = prompt("ingrese una edad.")  // Pide la edad (pero la recibe como texto, no como número).
let age_num = Number(age)//transformamos en numero


while(age === "" && isNaN(edadNumber) && edadNumber < 0 && !Number.isInteger(edadNumber) ){ 
    // Este es un "bucle". Mientras el usuario se equivoque, se repetirá lo de adentro.
    // Es como un portero de discoteca que no te deja pasar hasta que des la edad correcta.
    age = prompt("Error: Por favor ingresa un dato valido") 
    eda = Number(age) // Volvemos a convertir el nuevo intento.
}


if (edadNumber < 18){
    // Si la condición es verdadera (menor de 18), se ejecuta este bloque.
    alert(`Hola ${nombre}, eres menor de edad`)
} else {
    // Si la condición no se cumple (18 o más), se ejecuta este plan B.
    alert(`Hola ${nombre}, eres mayor de edad`)
    }