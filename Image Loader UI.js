let btn = document.getElementById("loadImg");
let img = document.getElementById("image");
let loading = document.querySelector(".loading");
let error = document.querySelector(".error");

btn.onclick = function () {
  loading.style.display = "block";
  error.style.display = "none";
  img.style.display = "none";

  loadImage("https://picsum.photos/300")
    .then((src) => {
      loading.style.display = "none";
      img.src = src;
      img.style.display = "block";
    })
    .catch(() => {
      loading.style.display = "none";
      error.style.display = "block";
    });
};

function loadImage(url) {
  return new Promise((resolve, reject) => {
    let image = new Image();
    image.onload = () => resolve(url);
    image.onerror = () => reject();
    image.src = url;
  });
}
