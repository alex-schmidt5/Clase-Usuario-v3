    import Usuario from "./clases/usuario.js";

    const usuarioPrueba = Usuario.crear("Alex", "alex@gmail.com", 18);

    document.getElementById("pinForm").addEventListener("submit", (e) => {
    e.preventDefault(); 

    const oldPin = document.getElementById("oldPin").value;
    const newPin = document.getElementById("newPin").value;
    const newPin2 = document.getElementById("newPin2").value;

    if (newPin !== newPin2) {
        alert("Error: Los nuevos PIN no coinciden.");
        return;
    }

    const exito = usuarioPrueba.cambiarPin(oldPin, newPin);

    if (exito) {
        alert("PIN cambiado correctamente.");

        e.target.reset();
    } else {
        alert("Error: El PIN actual es incorrecto.");
    }
    });
