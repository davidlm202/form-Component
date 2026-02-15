let nombre = document.getElementById('name')
let last = document.getElementById('last')
let email = document.getElementById('email')
let password = document.getElementById('password')
let botonEnviar = document.getElementById('btnEnviar')



botonEnviar.addEventListener('click', function (event) {
    event.preventDefault()
    if (nombre.value === "" || last.value === "" || email.value === "" || password.value === "") {
        alert("Alguno de los campos esta vacio revisar bien y llenar.")
    } else {
        alert(nombre.value + "\n" +
            last.value + "\n" +
            email.value + "\n" +
            password.value + "\n"
        )
    }
})

