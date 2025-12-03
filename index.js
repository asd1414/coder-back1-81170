// // diferentes tipos de console

// console.log("holiss")

// console.info("holis info")

// console.warn("holis en warning")

// console.error("holis con error!")


// //imprimiendo diferentes tipos de datos

// console.log("hoola")
// console.log(1234)
// console.log(true)
// console.log(null)
// console.log(undefined) //es una variable declarada pero no tiene asignado ningun valor
// console.log({ id: 1, nombre: "cocacola", precio: 1500 })
// console.log(["nombre1", "nombre2", "nombre3"])



// // concepto de mutabilidad
// //variable
// let nombre2 = "Marcelo"  // una variable por defecto es mutable (puede cambiar de valor)

// nombre2 = "Ariel"

// if (nombre2.length > 3) {
//   nombre2 = "benja"
// }
// console.log(nombre2)

// // constante
// const nombre = "Marcelo"  // una constante por defecto NO es mutable (no puede cambiar de valor)

// // nombre = "Ariel"

// if (nombre.length > 3) {
//   // nombre= "benja"
// }
// console.log(nombre)


// // objetos (arrays y funciones anonimas y flechas seria una buena practica definirlos como una constante)
// const producto = {
//   id: 1,
//   nombre: "fanta",
//   precio: 20,
//   categoria: "bebidas"
// }

// console.log(producto)
// producto.nombre = "sprite"; //las propiedades de los objetos si son mutables
// console.log(producto)


// 3 tipos de funciones

// opcion 1 => usando la palabra funcion
// function sumar (valor1, valor2){
//     return valor1 + valor2
// }
// console.log(sumar(11,20))



// opcion 2 => funcion anonima, usamos la funcion que no tiene nombre, pero el nombre de la funcion es la variable

// const sumar = function(valor1, valor2) {

//     return valor1 + valor2
// }
// console.log("Resultado: ", sumar(5, 1))


// opcion 3 => funcion flecha, no tiene nombre, se reemplaza la palabra "function" por "=>"

// const sumar =(valor1, valor2) => {
//     return valor1 + valor2
// }

// console.log("Resultado: ", sumar(8, 11))


// ejemplo practico 1

// const mostrarLista = (unArray) => {
//   if (unArray.length == 0) {
//     console.log("lista vacia");
//   } else {
//     unArray.forEach(elemento => {
//       console.log(elemento)
//     })
//     console.log("total: " + unArray.length)
//   }
// }

// const nombres = ["marcelo", "andrea", "benja", "rocio", "eve", "mia"]
// mostrarLista(nombres)


// // clases
// class Persona {
//   constructor(nombre, apellido) {
//     this.name = nombre; // propiedades
//     this.lastname = apellido;
//   }

//   static especie = "humano"


//   getFullName() { //metodos, (funcion)
//     return this.lastname + ", " + this.name
//   }

//   getSpecie() {
//     return "holis soy " + Persona.especie
//   }

// }

// const persona1 = new Persona("Marcelo", "Aguero");
// const persona2 = new Persona("Andrea", "Santana")
// console.log(persona1.getFullName())
// console.log(persona1.getSpecie())
// console.log(persona2.getFullName())





// clase CONTADOR

class Contador {
  constructor(nombre) {
    this.nombre = nombre
    this.contador = 0
  }


  static contadorGlobal = 0


  getResponsable() {
    return this.nombre
  }


  contar() {
    this.contador++
    Contador.contadorGlobal++
  }

  getCuentaIndividual() {
    return this.contador
  }

getCuentaGlobal(){
  return Contador.contadorGlobal
}

}


const contador1 = new Contador("Contador #1")

const contador2 = new Contador("contador #2")

const contador3 = new Contador("Contador #3")

contador1.contar()
contador1.contar()
contador1.contar()

contador2.contar()
contador2.contar()

contador3.contar()

console.log(contador1.getResponsable() + "=> ", + contador1.getCuentaIndividual())
console.log(contador2.getResponsable() + "=> ", + contador2.getCuentaIndividual())
console.log(contador3.getResponsable() + "=> ", + contador3.getCuentaIndividual())
console.log("Contador Global: " + contador1.getCuentaGlobal())



