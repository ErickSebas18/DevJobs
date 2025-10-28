const filter_tech = document.querySelector("#filter-technology");
const jobs = document.querySelector("#filter-location");

filter_tech.addEventListener("change", () => {
  const articles = document.querySelectorAll(".job-listing-card");
  articles.forEach((article) => {
    const p = article.querySelector("p").textContent.toLowerCase();
    if (p.includes(filter_tech.value)) {
      article.classList.remove("hidden");
    } else {
      article.classList.add("hidden");
    }
  });
});

jobs.addEventListener("change", () => {
  const articles = document.querySelectorAll(".job-listing-card");
  articles.forEach((job) => {
    //const l = job.dataset.ubicacion;
    const location = job.getAttribute("data-modalidad");
    const isShown = jobs.value === "" || jobs.value === location;
    job.classList.toggle('is-hidden', isShown === false);
  });
});