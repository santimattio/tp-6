class Tarea{
    constructor(titulo, descripcion){
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.completado = false;
    }

    getTitulo(){
        return this.titulo;
    }
    getCondicion(){
        return this.completado;
    }
    cambiarCondicion(){
        this.completado = !this.completado;
    }
}
var tarea;


var lista = [];

function enviar(){
    
    var titulo = document.getElementById("titulo").value;
    var descripcion = document.getElementById("descripcion").value;

    tarea = new Tarea(titulo, descripcion);
    lista.push(tarea)

    listarTareas();
}

function listarTareas(){
    document.getElementById("result").innerHTML = "";
    
    for(var i = 0; i < lista.length; i++){
        t = lista[i]
        document.getElementById("result").innerHTML += "Tarea: " + t.titulo + " " + t.descripcion;
        
        if(t.getCondicion()){
            document.getElementById("result").innerHTML += "<button onclick='cambiar(" + i + ")'>Completo</button>" + "<br>";
        }else{
            document.getElementById("result").innerHTML += "<button onclick='cambiar(" + i + ")'>Incompleto</button>" + "<br>";
        }


    }
}

function cambiar(indice){
    lista[indice].cambiarCondicion();
    listarTareas()
}