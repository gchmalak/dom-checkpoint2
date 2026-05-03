# Color Changer 🎨

A simple interactive web app that changes a box's background to a random color on button click. Built with vanilla HTML, CSS, and JavaScript.

## Project Structure
## How It Works

- On page load, `DOMContentLoaded` fires and selects the `#color-box` and `#change-color-btn` elements
- Clicking the button calls `getRandomColor()` which generates a random 6-digit hex color
- The hex color is applied to the box's `backgroundColor`

```js
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
```



## Tech

HTML · CSS · JavaScript
