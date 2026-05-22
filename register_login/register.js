document.getElementById("form_cont").addEventListener("submit",function data(e){
    e.preventDefault();
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let phone=document.getElementById("phone").value;
    let errormail=document.getElementById("errormail")
    let pwd=document.getElementById("pwd")
    // console.log(name,email,password,phone);
    let emailpattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
    let pwdpattern=/(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#!$%^&*]).{8,}$/
    if (!emailpattern.test(email)){
        errormail.textContent="Invalid mail"
        return
    }
    if(!pwdpattern.test(password)){
        pwd.textContent="Password is not matching with given criteria"
        return
    }
    let userdata={
        name:name,
        email:email,
        password:password,
        phone:phone
    }
    console.log(userdata);
    localStorage.setItem("userdata",JSON.stringify(userdata))
    alert("Registration Successful")
    window.location.href="./login.html"
})
