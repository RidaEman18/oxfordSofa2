  
  function register(){
  var emailField = document.getElementById("myemail1");
  var username1 = document.getElementById("username1");

  var passField = document.getElementById("mypass1");
  var username = username1.value.trim();

  var email = emailField.value.trim();
  var password = passField.value.trim();

  var usermessage = document.getElementById("usermessage1")
  var emailmessage = document.getElementById("emailmessage1");
  var passmessage = document.getElementById("passmessage1");
  var mainmessage = document.getElementById("mainmessage1");
  usermessage.textContent = "";
  emailmessage.textContent = "";
  passmessage.textContent = "";
  mainmessage.textContent = "";

   if(email=="" && password=="" && username==""){
      emailmessage.textContent="fill your email"
      passmessage.textContent="fill your password"
    usermessage.textContent="fill your username"
    }
    else if(email=="" || password=="" || username==""){
        if(email==""){
      emailmessage.textContent="fill your email"
        }
      
        else{
              passmessage.textContent="fill your password"
  
        }
        if(username==""){
          usermessage.textContent="fill your username"
        }
    }

 else if(email && password && username){
        if(password.length<8){
              passmessage.textContent="password must have 8 values"
        }
        else if(password.length>=8){       
        let capital = /[A-Z]/.test(password);
  let special = /[@!#$%^]/.test(password);
  if(!capital || !special){
    passmessage.textContent = "Password must contain 1 capital letter and 1 special character";
    return
  }
  
  const users = JSON.parse(localStorage.getItem("oxfordsofa")) || [];
  const exist = users.some(user => user.email === email);
  if(exist){
    mainmessage.textContent = "Email already exists";
    return;
  }
  users.push({username, email, password });
  localStorage.setItem("oxfordsofa", JSON.stringify(users));
  mainmessage.textContent = "Registered successfully!";
  window.location.href="home.html"
        }  
    }   

}
  
  function login(){
    var emailField = document.getElementById("myemail");
    var passField = document.getElementById("mypass2");
    var email = emailField.value;
    var password = passField.value;

    var emailmessage = document.getElementById("emailmessage");
    var passmessage = document.getElementById("passmessage");
    var mainmessage = document.getElementById("mainmessage");
    emailmessage.textContent="";
    passmessage.textContent="";
    mainmessage.textContent="";

    if(email=="" && password==""){
      emailmessage.textContent="fill your email"
      passmessage.textContent="fill your password"

    }
    else if(email=="" || password==""){
        if(email==""){
      emailmessage.textContent="fill your email"
        }
        else{
              passmessage.textContent="fill your password"
  
        }
    }

    else if(email && password){

        if(password.length<8){
              passmessage.textContent="password must have 8 values"

        }
        else if(password.length>=8){
          let capital = /[@!#$%^]/.test(password)
          let special = /[A-Z]/.test(password)

          
            if(!capital || !special){
              passmessage.textContent="password must have 8 characters that contain atleast 1 special character and 1 Capital letter"
              return
            }
             const users = JSON.parse(localStorage.getItem("oxfordsofa")) || [];
  const exist = users.some(user => user.email === email);
  if(exist){
    mainmessage.textContent = "Email already exists";
    return;
  }
  users.push({ email, password });
  localStorage.setItem("oxfordsofa", JSON.stringify(users));
  mainmessage.textContent = "Registered successfully!";
  window.location.href="home.html"

        }
      
    }
   
}
 function showpass(){
      var passfield = document.getElementById("mypass1");
      var icon = document.getElementById("icon");
      if(passfield.type === "password"){
          passfield.type="text";
             
          icon.classList.remove("fa-eye")
       icon.classList.add("fa-eye-slash")
      }
      else{
          passfield.type="password";
              icon.classList.remove("fa-eye-slash") 
        icon.classList.add("fa-eye")
      
  
       
      }
  }

  function showpass1(){
      var passfield = document.getElementById("mypass2");
      var icon = document.getElementById("icon1");
      if(passfield.type === "password"){
          passfield.type="text";
             
          icon.classList.remove("fa-eye")
       icon.classList.add("fa-eye-slash")
      }
      else{
          passfield.type="password";
              icon.classList.remove("fa-eye-slash") 
        icon.classList.add("fa-eye")
      
  
       
      }
  }

  // footer textarea
  function footerpostbutton(){
    var textareafield = document.getElementById("footertextarea");
    textarea = textareafield.value;
    
    var tamessage = document.getElementById("textareamessage")
    var tamainmessage = document.getElementById("tamainmessage")

     tamessage.textContent="";
     tamainmessage.textContent="";

     if(textarea==""){
      tamessage.textContent="fill the message"
     }
     else{
      tamainmessage.textContent="post successfully"
      textareafield.value="";
      
     }
  }


// footer rating

   const stars = document.querySelectorAll(".stars i")
   

 stars.forEach((star, index1) => {

    star.addEventListener("click", () => {
       

        stars.forEach((star, index2) => {
           
          

            index1 >= index2 ? star.classList.add("active") : star.classList.remove("active");

        })
    })
 })