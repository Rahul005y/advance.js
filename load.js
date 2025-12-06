let btn = document.getElementById("loadBtn");
let loading = document.querySelector(".loading");
let success = document.querySelector(".success");
let error = document.querySelector(".error");

btn.onclick = function () {
  loading.style.display = "block";
  success.style.display = "none";
  error.style.display = "none";

  fakeDataPromise()
    .then(() => {
      loading.style.display = "none";
      success.style.display = "block";
    })
    .catch(() => {
      loading.style.display = "none";
      error.style.display = "block";
    });
};

function fakeDataPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() > 0.3 ? resolve() : reject();
    }, 2000);
  });
}
