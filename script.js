const words = ["Simple.", "Fast.", "Easy."];
const rotator = document.querySelector(".text-rotator");
let index = 0;

function rotateWords() {
  rotator.textContent = words[index];
  index = (index + 1) % words.length;
  setTimeout(rotateWords, 1500);
}

rotateWords();
