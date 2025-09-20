const form = document.querySelector ("#forms");

form.addEventListener('submit', function(e){
    e.preventDefault();

    const fields = [
        {
            id: 'nome',
            validador:nameIsValid
        },
        {
             id: 'ultimo_nome',
            validador:nameIsValid
        },
        {
            id:"nascimento",
            validador:dateIsValid
        },
        {
            id: "email",
            validador: emailIsValid
        },
        {
            id: "senha",
            validador: senhaIsValid
        },
        {
            id: "confirmar-senha",
            validador:confirmarSenhaIsValid
        }

    ]
    const errorIcon = `<i class="fa-solid fa-triangle-exclamation"></i>`;
    fields.forEach(function(field){
        const input = document.getElementById(field.id);
        const inputValue = input.value;
        const inputbox = input.closest(".input_box");
       
        const errorSpan = inputbox.querySelector('.error');
        errorSpan.innerHTML = "";
        inputbox.classList.add("valid");
        inputbox.classList.remove("invalid");
        
        const fieldValidador = field.validador(inputValue);

        if(!fieldValidador.isValid){
        errorSpan.innerHTML = ` ${errorIcon} ${fieldValidador.errorMensagems}`;
        inputbox.classList.add("invalid");
        inputbox.classList.remove("valid");
        return;
    };
})

    const genero = document.getElementsByName("genero")
    const radioContainer = document.querySelector(".radio_container");
    const radioErrorSpan = radioContainer.querySelector(".error")

    const selectGenero = [...genero].find(input => input.checked);
    if(selectGenero){
        radioContainer.classList.add("valid")
        radioContainer.classList.remove("invalid")
        radioErrorSpan.innerHTML = "";
    }
    else{
        radioContainer.classList.remove("valid")
        radioContainer.classList.add("invalid")
        radioErrorSpan.innerHTML = `${errorIcon} selecione seu genero`
    }
})


function isEmpty(value){
    return value === "";
}

function nameIsValid(value){
   const validador = {
        isValid: true,
        errorMensagem: null
   }

    if (isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }

    const min = 3;
    if (value.length < min){
        validador.isValid = false;
        validador.errorMensagem = `O campo deve ter no mínimo ${min} caracteres!`
        return validador;
    }

    const regex = /^[a-zA-Z\u00C0-\u00FF\s]+$/;
    if (!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo deve conter apenas letras!';
        return validador;
    }

    return validador;
}

function dateIsValid(value){
    const validador = {
        isvalid: true,
        errorMensagems:null
    }
    if (isEmpty(value)){
        validador.isvalid = false;
        validador.errorMensagems = "a data de nascimento e obrigatoria";
        return validador;
    }
    const year = new Date(value).getFullYear();
    if (year < 1920 || year > new Date().getFullYear()){
        validador.errorMensagems = 'data invalida!'
        return validador;
    }
    return validador;
}

function emailIsValid(value){
    const validador = {
        IsValid: true,
        errorMensagems:null
    }
    if(isEmpty(value)){
        validador.IsValid = false,
        validador.errorMensagems = ('o email é obrigatorio');
        return validador;
    }

    const regex = new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$");
    if (!regex.test(value)){
        validador.IsValid = false;
        validador.errorMensagems = ('o email precisa ser valido!');
        return validador;
    }
     return validador;

}

function senhaIsValid(value){
    const validador={
        isValid: true,
        errorMensagems: null
    }

    if (isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagems = 'a senha é obrigatoria';
        return validador;
    }

    const regex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");
    if (!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagems = `
            sua senha deve conter ao menos: <br>
            8 digitos <br>
            1 letra maiúscula <br>
            1 letra minúscula <br>
            1 numero <br>
            1 caractere especial!
        `
        return validador;
    }
    return validador;
}

function confirmarSenhaIsValid(value){
    const validador ={
        isValid:true,
        errorMensagems:null
    }
    if (isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagems = "a confirmacao da senha e obrigatoria" ;
        return validador;
    }

    const valorSenha = document.getElementById("confirmar-senha").value;

    if (valorSenha !== value){
        validador.isValid = false;
        validador.errorMensagems = "as senhas nao conferem";
        return validador;
    }
    return validador;
}  








































const passwordIcons = document.querySelectorAll(".password_icon");
console.log(passwordIcons)

passwordIcons.forEach(icon=>{
    icon.addEventListener('click', function(){
    const input = icon.parentElement.querySelector('.form_control');
    input.type = input.type === 'password' ? 'text' : 'password';
    icon.classList.toggle('fa-eye');
    icon.classList.toggle('fa-eye-slash');
    });
});
