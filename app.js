let btn = document.getElementById("color1");
let btn2 = document.getElementById("color2");
let copyDiv = document.querySelector(".codeBox");

let rgb1 = "#004773";
let rgb2 = "#54d542";
const hexValues = () => {
  let hexValueColor = "0123456789abcdef";
  let colors = "#";
  for (let i = 0; i < 6; i++) {
    colors = colors + hexValueColor[Math.floor(Math.random() * 16)];
  }
  return colors;
};

const handlebtn1 = () => {
  rgb1 = hexValues();
  console.log(rgb1);

  btn.innerText = rgb1;
  document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
  copyDiv.innerHTML = `background-image: linear-gradient(to right, ${rgb1} , ${rgb2})`;
};

const handlebtn2 = () => {
  rgb2 = hexValues();
  console.log(rgb2);
  btn2.innerText = rgb2;

  document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`;
  copyDiv.innerHTML = `background-image: linear-gradient(to right, ${rgb1} , ${rgb2}`;
};
btn.addEventListener("click", handlebtn1);
btn2.addEventListener("click", handlebtn2);
copyDiv.addEventListener("click", () => {
  navigator.clipboard.writeText(copyDiv.innerText);
  alert("code coped is : " + copyDiv.innerText)
});
