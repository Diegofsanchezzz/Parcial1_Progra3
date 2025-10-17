class Carta {
    id;
    urlScryFall ;
    nombre; 
    urlImagen;
    precio;
    constructor(id, urlScryFall, nombre, urlImagen, precio) {
        this.id = id;
        this.urlScryFall = urlScryFall;
        this.nombre = nombre;
        this.urlImagen = urlImagen;
        this.precio = precio; 

    }

    toJsonString(){
        return JSON.stringify({
            id:this.id,
            urlScryFall:this.urlScryFall,
            nombre:this.nombre,
            urlImagen:this.urlImagen,
            precio:this.precio
        });
    }


    static createFromJsonString(json){ 
        const mesi = JSON.parse(json);
        if (!mesi){
            console.log("json invalido");          
            return }
        return new Carta(mesi.id, mesi.urlScryFall, mesi.nombre,mesi.urlImagen,mesi.precio);
    }

    createHtmlElement(){
        return `<div id="${this.id}">        
            <img src="${this.urlImagen}">
            <h2>${this.nombre}</h2>
            <p>${this.precio}$</p>
            <a href="${this.urlScryFall}">Guardar</a>
        </div>`
    }
}