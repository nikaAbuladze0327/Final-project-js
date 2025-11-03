//cookie
const checkC = document.getElementById("myCheckBox");
const divC = document.getElementById("divMain");
//nav wraper
const navWraper = document.getElementById("navDiv");
//loginB
let loginB = document.getElementById("loginB");
let registerf = document.getElementById("register-form");
let emails = document.getElementById("emailText");

const closeB = document.getElementById("closeB");
//burgerM
let burgerM = document.getElementById("burgerM");
let target = document.getElementById("target");
let options = document.getElementById("options");
//bruger menu
target.addEventListener("click", function (e) {
  this.classList.toggle("active");
  options.classList.toggle("optA");
});
//scroll top
let mybutton = document.getElementById("goTop");
//
loginB.addEventListener("click", function () {
  registerf.classList.add("active");
});
closeB.addEventListener("click", function () {
  registerf.classList.remove("active");
});
//login button
registerf.addEventListener("submit", function (item) {
  item.preventDefault();
  let errorebi = {};

  let user = document.getElementById("username-text").value.trim();
  if (user === "") {
    errorebi.username = "username field is empty";
  }
  //
  let passw = document.getElementById("password-text").value.trim();
  if (passw === "") {
    errorebi.password = "password field is empty";
  }
  let passw1 = document.getElementById("password-repeat").value.trim();
  if (passw !== passw1) {
    errorebi.passwordR = "passwords dont match";
  }
  //

  let radio = false;
  this.querySelectorAll(".gender-radio").forEach((elem) => {
    if (elem.checked) {
      radio = true;
    }
  });
  if (!radio) {
    errorebi.gender = "select a gender";
  }
  //;
  let check = document.getElementById("check").checked;
  if (!check) {
    errorebi.agree = "u shoud agree our terms and condicions";
  }
  //

  this.querySelectorAll(".error-text").forEach((element) => {
    element.innerHTML = "";
  });
  //
  //
  for (let i in errorebi) {
    let Etext = document.getElementById("error-" + i);
    if (Etext) {
      Etext.innerText = errorebi[i];
    }
  }
  if (Object.keys(errorebi).length === 0) {
    registerf.classList.remove("active");
    alert("u have logged in");
  }

  //
});

//email funcion

let email = document.getElementById("emailText");
email.addEventListener("keyup", function () {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  let emailError = document.getElementById("error-email");
  let emailValue = email.value;

  if (emailValue.match(emailRegex)) {
    emailError.innerText = "your email is valid";
    emailError.style.color = "blue";
  } else {
    emailError.innerText = "your email is invalid";
    emailError.style.color = "red";
  }
  if (emailValue === "") {
    emailError.innerHTML = "";
  }
});
//slider
var splide = new Splide(".splide", {
  perPage: 3,
  rewind: true,
});

splide.mount();
// Get the button:

// When the user scrolls down 20px from the top of the document, show the button
//

window.addEventListener("scroll", scrollFunction);
mybutton.addEventListener("click", topFunction);

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}
//cookies
checkC.addEventListener("click", function () {
  if (checkC.checked) {
    document.cookie =
      "cookiesAgreed; expires=Thu, 18 Dec 2013 12:00:00 UTC; path=/";
    divC.classList.add("hide");
  }
});
if (document.cookie.includes("cookiesAgreed=true")) {
  divC.classList.add("hide");
}

//fetch a products

let productsMassive = [];

function produc() {
  fetch("https://fakestoreapi.com/products", { method: "GET" })
    .then((response) => {
      if (!response.ok) {
        throw new Error("cant fetch");
      }
      return (response = response.json());
    })
    .then((data) => {
      const prodWraper = document.getElementById("prodWraper");

      //creating div for each item
      data.forEach((item) => {
        let div = document.createElement("div");
        let h3 = document.createElement("h3");
        let h4 = document.createElement("h4");

        //
        h3.innerText = item.title;
        h4.innerText = item.category;
        div.classList.add("productsW");
        productsMassive.push(div);

        //
        div.appendChild(h3, h4);
        prodWraper.appendChild(div);
      });
      console.log(productsMassive);

      console.log(data);
    })
    .catch((error) => {
      let errorParagraf = document.createElement("p");
      errorParagraf.classList.add("error-text");
      errorParagraf.innerText = "the servers status is not ok";
      navWraper.appendChild(errorParagraf);
      console.log(error);
    });
}
produc();
//filter logic
let mySearchBar = document.getElementById("searchMyInput");
function filterProduct(searchI) {
  productsMassive.forEach((i) => {
    if (i.innerText.toLowerCase().includes(searchI.toLowerCase().trim())) {
      i.classList.remove("hide");
    } else {
      i.classList.add("hide");
    }
  });
}
mySearchBar.addEventListener("keyup", function () {
  filterProduct(this.value);
});

//acordion
let afterText = document.querySelectorAll(".acordionI");
afterText.forEach((item) => {
  item.addEventListener("click", function (i) {
    this.classList.toggle("active");
  });
});
