let username = document.querySelector("#username");

let password = document.querySelector("#password");

let confirm_password = document.querySelector("#confirm_password");

let submit = document.querySelector("#submit");

let user = document.querySelector("#usererror");

let email = document.querySelector("#emailerror");

let confir = document.querySelector("#confirmerror");

let emaile = document.querySelector("#email");

let container = document.querySelector(".container");

let pass = document.querySelector("#passerror");




submit.addEventListener("click",(e)=>{
    e.preventDefault();
    
    if (username.value===""){
        username.style.border="2px solid red";
        user.innerText="enter valid username";
    }else {
        username.style.border="2px solid #000";
        user.innerText="";
    }
    if (emaile.value===""){
        emaile.style.border="2px solid red";
        email.innerText="enter valid email";
    }else {
        emaile.style.border="2px solid #000";
        email.innerText="";
    }
    if (password.value===""){
        password.style.border="2px solid red";
        pass.innerText="enter valid passwordl";
    }else {
        password.style.border="2px solid #000";
        pass.innerText="";
    }
    if (confirm_password.value!==password.value){
        confirm_password.style.border="2px solid red";
        confir.innerText="Password doest match";
    }else {
        confirm_password.style.border="2px solid #000";
        confir.innerText="";
    }
    if (username.value!==""){
        if(emaile.value!==""){
            if (password.value!==""){
                if (confirm_password.value===password.value){
                    alert("for submitted sucessfully");
                }
            }
        }
    }
        
})