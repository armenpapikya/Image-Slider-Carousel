const mainImage = document.getElementById("currentImage");
const slides = document.getElementsByClassName("image-slide");

for (let i = 0; i < slides.length; i++) {
  slides[i].addEventListener("click", function () {

    mainImage.src = this.src;

    for (let j = 0; j < slides.length; j++) {
      slides[j].classList.remove("active");
    }

    this.classList.add("active");
  });
}