const animal = {
    raza : "canino",
    edad : 1,
    nombre : "Rambo",
};

class Persona {
    constructor(nombre, edad, dni) {
        this.nombre = nombre;
        this.edad = edad;
        this.dni = dni;

    }
    saludar(){
        console.log("Hola soy" + this.nombre)
    }
}

    class Estudiante extends Persona {
        constructor(nombre, edad, dni, carrera, universidad) {
            super(nombre, edad, dni);
            this.carrera = carrera;
            this.universidad = universidad;
        }
    }

const persona1= new Persona("Juan", "25 años", "123456789")

const persona2= new Persona("Carlos", "23 años", "987654321")

const estudiante= new Estudiante("maria", "26 años", "987123121", "TUP", "UTN");



console.log(persona1)
console.log(persona2)
persona2.saludar();
console.log(estudiante);