let storeddata=JSON.parse(localStorage.getItem("userdata"))
console.log(storeddata);
// console.log((storeddata.email));


document.getElementById("formcont").addEventListener("submit",function data(e){
    e.preventDefault();
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let data={
        email:email,
        password:password,
    }
    localStorage.setItem("data",JSON.stringify(data))
    if (storeddata.email===data.email && storeddata.password===data.password){
        alert("Login successful")
        window.location.href="../home/home.html"
    }
    else{
        alert("enter valid credentials")
    }
})


