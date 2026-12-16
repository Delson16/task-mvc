const eye = document.querySelector("#eyePassword");
const inputPassword = document.querySelector("#inputPassword");

if (eye !== null) {
  eye.addEventListener("click", () => {
    if (eye.getAttribute("src") === "img/openEye.png") {
      eye.src = "img/closeEye.png";
      inputPassword.type = "password";
    } else {
      eye.src = "img/openEye.png";
      inputPassword.type = "text";
    }
  });
}




