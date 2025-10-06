function bon(){
  navee = document.getElementById('jpo');
  navee.style.display = "none";
  // navee.classList.add("bnd");
}
function menu(){
  // document.getElementById("ham").style.display="none";
  navee = document.getElementById('jpo');
  navee.style.display = "block"
}

let index = 0;
    const inner = document.querySelector(".carousel-inner");
    const dots = document.querySelectorAll(".dot");
    const total = document.querySelectorAll(".carousel-inner img").length;

    function showSlide(n) {
      if (n >= total) index = 0;
      if (n < 0) index = total - 1;
      inner.style.transform = `translateX(${-index * 100}%)`; 
      dots.forEach(dot => dot.classList.remove("active"));
      dots[index].classList.add("active");
    }

    function nextSlide() {
      index++;
      showSlide(index);
    }

    function prevSlide() {
      index--;
      showSlide(index);
    }

    document.querySelector(".next").addEventListener("click", nextSlide);
    document.querySelector(".prev").addEventListener("click", prevSlide);

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        index = i;
        showSlide(index);
      });
    });

    // Auto Slide every 3s
    setInterval(nextSlide, 3000);

    showSlide(index);