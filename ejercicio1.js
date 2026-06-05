const usuarios = {
    "Gabriel Osorio": {
        pass: "EU1234",
        foto: "gabriel.jpg"
    },
    "Gissel Hernandez": {
        pass: "Ariana grande",
        foto: "gissel.jpg"
    },
    "Norvin goat": {
        pass: "rico123",
        foto: "ninito.jpg"
    },
    "Jaciel Rivas": {
        pass: "jaci777",
        foto: "jaci.jpg"
    },
    "Johan churro": {
        pass: "churro",
        foto: "primera.jpg"
    },
    "Daniela Espinoza": {
        pass: "Dani",
        foto: "Daniela.jpeg"
    }
};



function Datos() {
    const usuario = document.getElementById("Usuario").value;
    const contraseña = document.getElementById("contraseña").value;

    if (usuario === "") {
        Swal.fire("Error", "Seleccione un usuario", "error");
        return;
    }

    if (contraseña === "") {
        Swal.fire("Error", "Ingrese la contraseña", "error");
        return;
    }


    if (usuarios[usuario] && usuarios[usuario].pass === contraseña) {

     Swal.fire({
    title: "Bienvenido",
    text: usuario,
    icon: "success"
});

       
        const foto = document.getElementById("fotoUsuario");
        foto.src = usuarios[usuario].foto;
        foto.style.display = "block";

  
        document.getElementById("menu").style.display = "block";

    } else {
        Swal.fire("Acceso denegado", "Contraseña incorrecta", "error");
    }
}




function Reset() {

    Swal.fire({
        title: "¿Limpiar todo?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí"
    }).then(r => {

        if (!r.isConfirmed) return;

        document.getElementById("Usuario").value = "";
        document.getElementById("contraseña").value = "";

        document.getElementById("fotoUsuario").style.display = "none";
        document.getElementById("menu").style.display = "none";

    });

}




function Actualizar() {
    Swal.fire({
        title: "¿Actualizar sistema?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí"
    }).then(r => {
        if (!r.isConfirmed) return;

        Swal.fire({
            title: "Actualizando...",
            didOpen: () => Swal.showLoading(),
            allowOutsideClick: false
        });

        setTimeout(() => {
           document.getElementById("Usuario").value = "";
        document.getElementById("contraseña").value = "";

        document.getElementById("fotoUsuario").style.display = "none";
        document.getElementById("menu").style.display = "none";

            Swal.fire("Listo", "Actualización completada", "success");
        }, 1500);
    });
}




function Guardar() {

    Swal.fire({
        title: "¿Desea guardar?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí",
        cancelButtonText: "Cancelar"
    }).then(r => {

        if (!r.isConfirmed) return;

        Swal.fire({
            title: "Guardando...",
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading()
        });

        setTimeout(() => {

        
            document.getElementById("Usuario").value = "";
            document.getElementById("contraseña").value = "";
            document.getElementById("fotoUsuario").style.display = "none";
            document.getElementById("menu").style.display = "none";

            Swal.fire("Listo", "Se guardó exitosamente", "success");

        }, 1500);

    });

}


function inicio() {
    Swal.fire({
        title: "¿Desea volver al inicio?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí",
        cancelButtonText: "Cancelar"
    }).then(r => {

        if (r.isConfirmed) {
            window.location.href = "Acceso.html";
        }

    });
}

function ejercicio1() {
    window.location.href = "Datos_hospital.html";
}
