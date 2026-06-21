function login()
{
    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(username === "anshu" &&
       password === "bubu")
    {
        window.location.href =
        "gifts.html";
    }
    else
    {
        document.getElementById("error")
        .innerHTML =
        "Username or Password is Incorrect!";
    }
}