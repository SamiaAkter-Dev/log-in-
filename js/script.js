let emailInput = document.querySelector('#emailInput');
let password = document.querySelector('#password');
let showPassword = document.querySelector('#showPassword');
let loginBtn = document.querySelector('#loginBtn');
let emailErrorMsg = document.querySelector('#emailErrorMsg');
let passwordError = document.querySelector('#passwordError');

loginBtn.addEventListener('click',() =>{
 let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

   if(emailInput.value === "") {
        emailInput.style.border = "1px solid red";
        emailErrorMsg.textContent = "Please Enter Your Email..!";

   }

   else if (!emailRegex.test(emailInput.value)) {

    emailErrorMsg.textContent ="Please Enter valid Email.!"
     emailInput.style.border = "1px solid red";

   }

   else{
    emailErrorMsg.textContent="";
     emailInput.style.border = "1px solid green"
   }


  if (password.value ==="") {

    passwordError.textContent = "please Enter your password..!"
    password.style.border ="1px solid red"
    
  }

  else if (!passwordRegex.test(password.value)) {
    passwordError.textContent ="please Enter valid password..!"
     password.style.border ="1px solid red"
  
   }

 else  {   
      passwordError.textContent ="log In successful..!" ;
       passwordError.style.color ="green"
     password.style.border ="1px solid green"

   }
   
   
})

 showPassword.addEventListener('click', () => {
        if(password.type === "password"){
            password.type = "text";
            showPassword.textContent = "Hide";
        }

        else{
            password.type = "password";
            showPassword.textContent = "Show";
        }
    })






