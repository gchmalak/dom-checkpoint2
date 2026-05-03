// event listener that waits for content to load
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM ready");
  //selecting color box and change color button
  const colorBox = document.getElementById("color-box");
  const changeColor = document.getElementById("change-color-btn");
  //   function that generates random colors in hexadecimal
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }
  //   event listener so that when we click the change color button it triggers the function and the colors change
  changeColor.addEventListener("click", () => {
    colorBox.style.backgroundColor = getRandomColor();
  });
});
