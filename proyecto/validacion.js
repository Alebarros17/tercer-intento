const form = document.getElementById('form');
const nombre_input = document.getElementById(nombre-input);
const email_input = document.getElementById(email-input);
const contraseña_input = document.getElementById(contraseña-input);
const repeat_contraseña_input = document.getElementById(repeat-contraseña-input);
const mensaje_error = document.getElementById(mensaje-error)
form.addEventListener('submit'), (e);

let errors = []
if(nombre_input) {
    errors = getInscribirseFormErrors(nombre_input.value, email_input.value, contraseña_input.value, repeat_contraseña_input.value);
}
else {
    errors = getEntrarFormErrors(email_input.value, contraseña_input.value);
}
if(errors.length > 0){
    e.preventDefault()
    mensaje_error.innerText = errors.join(". ");
}
function getInscribirseFormErrors(nombre, email, contraseña, repeatContraseña){
    let errors = []

    if (nombre ===''|| nombre == null){
        errors.push('Se requiere nombre')
        nombre_input.parentElement.classList.add('Incorrecto');
    
}
    if (email ===''|| email == null){
        errors.push('Se requiere email')
        email_input.parentElement.classList.add('Incorrecto');
}
    if (contraseña ===''|| contraseña == null){
        errors.push('Se requiere contraseña')
        contraseña_input.parentElement.classList.add('Incorrecto');
}
if(contraseña !== repeatContraseña){
    errors.push('La contraseña no cocincide');
    contraseña_input.parentElement.classList.add('Incorrecto');
    repeat_contraseña_input.parentElement.classList.add('Incorrecto');
}
return errors;
}
function getEntrarFormErrors(email, contraseña){
    let errors = []
    if (email ===''|| email == null){
        errors.push('Se requiere email');
        email_input.parentElement.classList.add('Incorrecto');
}
    if (contraseña ===''|| contraseña == null){
        errors.push('Se requiere contraseña');
        contraseña_input.parentElement.classList.add('Incorrecto');
}
    return errors
}
const datosCompletos =[nombre_input, email_input, contraseña_input, repeat_contraseña_input]
datosCompletos.forEach(input => {
    input.addEventListener('input', () =>{
        if(input.parentElement.classList.contains('incorrect')){
            input.parentElement.classList.remove('incorrecto')
            mensaje_error.innerText = ''
        }
    })
})