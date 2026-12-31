
/* ================================
   BEFORE 2027 BEGINS
   Main Stylesheet
================================ */

:root {
  --cream: #f5f0e8;
  --paper: #fffdf8;
  --champagne: #d8c7a8;
  --gold: #ad8b58;
  --brown: #44382e;
  --muted: #897d70;
  --shadow: rgba(72, 55, 35, 0.12);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  background:
    radial-gradient(
      circle at 15% 20%,
      rgba(226, 212, 187, 0.25),
      transparent 40%
    ),
    var(--cream);
  color: var(--brown);
  font-family: "DM Sans", sans-serif;
  -webkit-font-smoothing: antialiased;
}

button {
  font: inherit;
  cursor: pointer;
}

.page-wrapper {
  width: 100%;
  min-height: 100vh;
  padding: 55px 22px;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* ================================
   INTRO SCREEN
================================ */

.intro-screen {
  width: 100%;
  max-width: 600px;
  text-align: center;
  animation: fadeIn 1s ease;
}

.eyebrow {
  color: var(--gold);
  font-size: 10px;
  letter-spacing: 4px;
  font-weight: 600;
  margin-bottom: 22px;
}

.intro-screen h1 {
  font-family: "Playfair Display", serif;
  font-size: clamp(38px, 8vw, 64px);
  font-weight: 400;
  line-height: 1.15;
  margin-bottom: 17px;
}

.intro-text {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

/* ================================
   ENVELOPE
================================ */

.envelope-container {
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 65px 0 35px;
  perspective: 1000px;
}

.envelope {
  position: relative;
  width: 230px;
  height: 150px;
  background: #d9c9aa;
  box-shadow: 0 15px 35px var(--shadow);
  border-radius: 3px;
  transform-style: preserve-3d;
  transition: transform 0.4s ease;
}

.envelope-back {
  position: absolute;
  inset: 0;
  background: #d9c9aa;
  z-index: 1;
}

.envelope-front {
  position: absolute;
  inset: 0;
  background: #e0d0b3;
  clip-path: polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%);
  z-index: 3;
}

.envelope-flap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: #cbb996;
  clip-path: polygon(0 0, 100% 0, 50% 55%);
  transform-origin: top center;
  transition: transform 0.7s ease;
  z-index: 4;
}

.letter-preview {
  position: absolute;
  width: 85%;
  height: 115px;
  left: 7.5%;
  bottom: 8px;
  background: var(--paper);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  z-index: 2;
  transition: transform 0.7s ease;
}

.letter-preview span {
  font-size: 8px;
  letter-spacing: 2px;
  color: var(--gold);
}

.letter-preview strong {
  font-family: "Playfair Display", serif;
  font-size: 21px;
  font-weight: 400;
}

.envelope-seal {
  position: absolute;
  z-index: 5;
  width: 29px;
  height: 29px;
  border-radius: 50%;
  background: var(--gold);
  color: white;
  display: grid;
  place-items: center;
  font-family: "Playfair Display", serif;
  font-style: italic;
  font-size: 13px;
  top: 48%;
  left: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 3px 8px rgba(0,0,0,0.12);
}

.envelope.open .envelope-flap {
  transform: rotateX(180deg);
}

.envelope.open .letter-preview {
  transform: translateY(-85px);
}

/* ================================
   BUTTONS
================================ */

.open-button {
  border: 1px solid var(--gold);
  background: transparent;
  color: var(--brown);
  padding: 13px 32px;
  border-radius: 30px;
  font-size: 12px;
  letter-spacing: 1px;
  transition: all 0.3s ease;
}

.open-button:hover {
  background: var(--gold);
  color: white;
}

.small-note {
  margin-top: 23px;
  font-size: 10px;
  color: var(--muted);
  letter-spacing: 0.5px;
}

/* ================================
   LETTER SCREEN
================================ */

.letter-screen {
  width: 100%;
  max-width: 680px;
  margin: auto;
  animation: letterAppear 0.8s ease both;
}

.hidden {
  display: none !important;
}

.back-button {
  display: block;
  margin: 0 auto 28px;
  padding: 9px 18px;
  border: 1px solid rgba(173, 139, 88, 0.35);
  background: rgba(255, 253, 248, 0.6);
  border-radius: 25px;
  color: var(--muted);
  font-size: 11px;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: var(--gold);
  color: white;
}

/* ================================
   LETTER CARD
================================ */

.letter-card {
  background: var(--paper);
  padding: clamp(28px, 7vw, 65px);
  border: 1px solid rgba(173, 139, 88, 0.16);
  box-shadow: 0 18px 55px rgba(72, 55, 35, 0.07);
  border-radius: 3px;
}

.letter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.letter-label,
.letter-date {
  font-size: 9px;
  letter-spacing: 2px;
  color: var(--gold);
  font-weight: 600;
}

.letter-divider {
  width: 100%;
  height: 1px;
  background: rgba(173, 139, 88, 0.3);
  margin: 23px 0 35px;
}

.letter-card h2 {
  font-family: "Playfair Display", serif;
  font-size: 30px;
  font-weight: 400;
  margin-bottom: 30px;
}

.letter-content {
  color: #65594d;
  font-size: 13px;
  line-height: 2;
}

.letter-content p {
  margin-bottom: 19px;
}

.signature {
  margin-top: 35px;
  color: var(--muted);
  font-size: 12px;
  line-height: 2;
}

.signature span {
  display: inline-block;
  margin-top: 8px;
  font-family: "Playfair Display", serif;
  font-size: 27px;
  font-style: italic;
  color: var(--brown);
}

.bottom-divider {
  margin: 35px 0 20px;
}

.letter-footer {
  text-align: center;
  color: var(--gold);
  font-size: 8px;
  letter-spacing: 3px;
}

/* ================================
   ANIMATIONS
================================ */

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes letterAppear {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ================================
   RESPONSIVE DESIGN
================================ */

@media (max-width: 480px) {
  .page-wrapper {
    padding: 45px 18px;
    align-items: flex-start;
  }

  .intro-screen {
    margin-top: 65px;
  }

  .intro-screen h1 {
    font-size: 39px;
  }

  .envelope-container {
    margin-top: 55px;
  }

  .letter-card {
    padding: 28px 23px;
  }

  .letter-content {
    font-size: 12px;
    line-height: 1.9;
  }

  .letter-card h2 {
    font-size: 27px;
  }

  .letter-header {
    font-size: 8px;
  }
}
