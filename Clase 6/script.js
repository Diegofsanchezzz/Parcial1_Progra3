// console.log("hello world")

// const saludar = () => {
//     console.log("Hola");
// }

// const titulo = document.getElementById("titulo");

// // titulo.addEventListener("click", saludar);

// titulo.addEventListener("click", (event) => {
//     console.log("Segunda funcion onclick");
//     console.log({event})

//     console.log(event.target.value);
// });

// // titulo.addEventListener("click", function () {
// //     console.log("Tercera funcion onclick");
// // });

// const input = document.getElementById("input");

// input.addEventListener("change", (event) =>{
//     console.log(event);
//     console.log(event.target.value);

//     console.log("completando un input")
// })

// const formulario = document.getElementById("formulario");

// formulario.addEventListener("submit", (event) => {
//     event.preventDefault();

//     console.log("envio el formulario");
// });

const inputName = document.getElementById("name");

const inputEmail = document.getElementById("email");

const inputPassword = document.getElementById("pass");

const formulario = document.getElementById("register");

// let dato = 11; // valor booleano es true
// dato = 0; // valor booleano es false

// dato = -99; // valor booleano es true

// dato = "Hola"; // valor booleano es true
// dato = ""; // valor booleano es false

// los de arriba son los mas importantes


// dato = [1, 2, 3, "hola"]; // valor booleano es true
// dato = []; // valor booleano es true

// dato = { name: "" }; // valor booleano es true
// dato.name // valor booleano es false

// dato = {}; // valor booleano es true

const errorName = document.getElementById("errorName");

const errorEmail = document.getElementById("errorEmail");

const errorPassword = document.getElementById("errorPassword");



 
formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    console.log("ejecuto el formulario");
        errorName.classList.add("oculto");
        errorPassword.classList.add("oculto");
        errorEmail.classList.add("oculto");
        

    const username = inputName.value;
    const password = inputPassword.value;
    const email = inputEmail.value;

    console.log({ username, password, email });

    // validaciones en js


    // || or
    // && y
     
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    document.remove("0error")
    document.remove("1error")
    document.remove("2 error")

    const errors = document.querySelectorAll(".error");

    if (errors.length) {
        errors.forEach((error) => {
            error.remove();
        });
    }


    const listaErrores = [];

    if (username.length < 6) {
        // si username="" true  y si username="algo" falso
        console.log("Se requiere ingresar un nombre de usuario valido");

        // .add agregar una clase
        // .remove eliminar una clase
        // .toggle Si tiene la clase, la elimina, sino la agrega

        errorName.classList.remove("oculto");
        listaErrores.push("Se requiere ingresar un nombre de usuario valido")

    }

    if (!username) {
    listaErrores.push("Debe ingresar un nombre de usuario");
    errorName.classList.remove("oculto");
    }
    if (username && username.length < 6) {
        listaErrores.push("El nombre de usuario debe ser mínimo 6 caracteres");
        errorName.classList.remove("oculto");
    }


    if (!password) {
        console.log("Se requiere ingresar un password");
        errorPassword.classList.remove("oculto");
        listaErrores.push("Se requiere ingresar un password valido")

    }

    if (!email || !regex.test(email)) {
        console.log("Se requiere ingresar un email");
        errorEmail.classList.remove("oculto");
        listaErrores.push("Se requiere ingresar un email valido")
    }

    console.log(listaErrores )

    if (listaErrores.length > 0) {
    // [elem1, elem2, elem3]
    listaErrores.forEach((element, index) => {
        const divErrores = document.createElement("div");
        divErrores.innerHTML = `<p id="${index}error">${element}<p/>`;
        divErrores.classList.add("error");
        formulario.appendChild(divErrores);
    });
    }

    // enviar el formulario
    });

    const array = ["primero", "segundo", "tercero"];

    // .map .forEach .filter .find .reduce .include .slice .spice 





  