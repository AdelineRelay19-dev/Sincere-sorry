
const openButton = document.querySelector("#open-letter");
const intro = document.querySelector("#intro");
const letterSection = document.querySelector("#letter-section");
const backButton = document.querySelector("#back-button");

openButton.addEventListener("click", () => {

  openButton.classList.add("opening");

  window.setTimeout(() => {

    intro.hidden = true;
    letterSection.hidden = false;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  }, 650);

});

backButton.addEventListener("click", () => {

  letterSection.hidden = true;
  intro.hidden = false;

  openButton.classList.remove("opening");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});
