//creando un objeto que contiene 3 productos (claves cuyo valor son objetos con sus propiedades)

let productos;

productos = {
    manzana: {
        id: 1,
        nombre: 'manzana',
        precio: 2000
    },
    banana: {
        id: 2,
        nombre: 'banana',
        precio: 1000
    },
    papaya: {
        id: 3,
        nombre: 'papaya',
        precio: 3000
    }
}

//creando una lista con numeros repetidos, luego se crea un set para eliminar los numeros repetidos
let listaNumerosRepetidos = [1,1,2,3,4,4,5,6,6,6,2,7,8,9,10,10];

let listaSinNumerosRepetidos = new Set(listaNumerosRepetidos);
console.log(listaSinNumerosRepetidos);

//se añade un nuevo numero al set
listaSinNumerosRepetidos.add(11);
console.log(listaSinNumerosRepetidos);

//usando .has para verificar si existe un numero en el set:
console.log(listaSinNumerosRepetidos.has(11));

//eliminamos un elemento del set:
listaSinNumerosRepetidos.delete(1);

//y vamos a recorrer con un for of el set para mostrar cada valor:
for (let numbers of listaSinNumerosRepetidos){
    console.log(numbers)
}

//se crea un Map
let miMap = new Map([
    ['comida', 'arroz'],
    ['ropa', 'camisa'],
    ['clase', 'matematicas']
]);
//se agrega un elemento al Map
miMap.set('tecnologia', 'portatil');
console.log(miMap);

// averiguamos si tiene tal elemento por su clave:
console.log(miMap.has('comida'))
//vemos su longitud con .size
console.log(miMap.size);


//recorreremos el objeto productos en un for import

for (let producto in productos){
   console.log(`${producto}: ${JSON.stringify(productos[producto])}`) //aqui permito que se imprima el objeto ya que en saldo no permite simplemente con agregarlo
}

for (let numbers of listaSinNumerosRepetidos){
    console.log(numbers)
}

miMap.forEach((valor, clave) =>{
    console.log(clave + ": " + valor)
})


        