function login(){


    let username = document.getElementsById("username").value;
    let password = document.getElementById("password").value;

    if(username=== "Hozan" && password === "Ja@kk0kult4"){
        window.location.href = "welcome.html";
    }
    else{
        document.getElementById("message").innerHTML =
        "Väärä käyttäjätunnus tai salasana";
    }
}

function register(){
    document.getElementById("registermessage").innerHTML =
    "Tunnus luotuonnistuneesti";
}
