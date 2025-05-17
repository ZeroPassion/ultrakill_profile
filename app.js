const texto1 = document.querySelector("#texto1");
const texto2 = document.querySelector("#texto2");
const texto3 = document.querySelector("#texto3");

const array_texto = [texto1, texto2, texto3];

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function animationDeslizar(elemento) {
  elemento.classList.add("deslizar");
}

async function animation() {
  for (let i = 0; i < array_texto.length; i++) {
    const elemento = array_texto[i];
    elemento.style.setProperty(
      "--chars",
      `${array_texto[i].textContent.length}ch`
    );
    elemento.classList.remove("hidden");
    elemento.classList.add("escribir");
    await esperar(2500);
    elemento.classList.remove("escribir");
    animationDeslizar(elemento);
    await esperar(1000);
  }
  await esperar(1500);
  const fondo = document.querySelector(".animacion__fondo");
  fondo.classList.add("desaparecer");
  await esperar(2000)
  fondo.toggleAttribute("hidden")
}

window.onload = animation;
