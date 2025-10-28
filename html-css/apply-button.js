const container = document.querySelector(".jobs-listings");

container.addEventListener("click", (event) => {
  const element = event.target;

  if (element.classList.contains("button-apply-job")) {
    element.textContent = "¡Aplicado!";
    element.classList.add("is-applied");
    console.log(element);
    element.disabled = true;
  }
});