// Typewriter Effect

const text = "B.Sc CS Student | Aspiring Software Developer | Future Zoho Engineer";

let i = 0;

function typeWriter() {

  if (i < text.length) {

    document.getElementById("tagline").innerHTML += text.charAt(i);

    i++;

    setTimeout(typeWriter, 70);

  }

}

typeWriter();

// Greeting Button

function sayHello() {

  alert("Hello! Thanks for checking out my portfolio ");

}

// Dark Mode Toggle

const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

  toggleBtn.textContent = 

    document.body.classList.contains("dark") ? "Light Mode" : " Dark Mode";

});