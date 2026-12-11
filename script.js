// navbar gets a background once you scroll down
var navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


// fill a shelf with colorful book spines (like the bottom of the guide slides)
var colors = ["#FF6B6B", "#4CC9F0", "#FFD23F", "#C77DFF", "#3DDC97"];

function makeBooks(shelfId) {
  var shelf = document.getElementById(shelfId);

  for (var i = 0; i < 70; i++) {
    var book = document.createElement("div");
    book.className = "book";

    // pick a color and a random size for each book
    book.style.backgroundColor = colors[i % colors.length];
    book.style.width = (18 + Math.floor(Math.random() * 22)) + "px";
    book.style.height = (50 + Math.floor(Math.random() * 40)) + "px";

    shelf.appendChild(book);
  }
}

makeBooks("books");
makeBooks("footer-books");
