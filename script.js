async function loginUser() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    });

    const result = await response.text();

    if(result === "Login Successful"){

        alert("Login Successful");

        window.location.href = "dashboard.html";

    }else{

        alert(result);

    }
}
function applyJob(company){

    alert("Successfully Applied for " + company);

}

function logoutUser(){

    alert("Logged Out Successfully");

    window.location.href = "login.html";

}
function viewProfile(){

    let profile = document.getElementById("profileBox");

    if(profile.style.display === "none"){

        profile.style.display = "block";

    }else{

        profile.style.display = "none";

    }
}

function logoutUser(){

    alert("Logged Out Successfully");

    window.location.href = "login.html";

}