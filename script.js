/* ================================
   BEFORE 2027 BEGINS
   Main Script
================================ */

document.addEventListener("DOMContentLoaded", () => {

  const introScreen = document.getElementById("introScreen");
  const letterScreen = document.getElementById("letterScreen");

  const envelope = document.getElementById("envelope");
  const openButton = document.getElementById("openButton");
  const backButton = document.getElementById("backButton");

  let isOpening = false;

  // OPEN THE LETTER
  openButton.addEventListener("click", () => {

    if (isOpening) return;

    isOpening = true;

    envelope.classList.add("open");

    openButton.disabled = true;

    setTimeout(() => {

      introScreen.classList.add("hidden");
      letterScreen.classList.remove("hidden");

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

      isOpening = false;
      openButton.disabled = false;

    }, 750);

  });


  // RETURN TO THE ENVELOPE
  backButton.addEventListener("click", () => {

    letterScreen.classList.add("hidden");
    introScreen.classList.remove("hidden");

    envelope.classList.remove("open");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

});

