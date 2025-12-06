let sendBtn = document.getElementById("sendOtp");
let verify = document.getElementById("verifyBtn");
let input = document.getElementById("verifyInput");
let otpBox = document.querySelector(".otpValue");

let loading = document.querySelector(".loading");
let success = document.querySelector(".success");
let error = document.querySelector(".error");

let otp = "";

sendBtn.onclick = function () {
  loading.style.display = "block";
  success.style.display = "none";
  error.style.display = "none";
  otpBox.innerText = "";

  new Promise((resolve) => {
    setTimeout(() => {
      otp = Math.floor(1000 + Math.random() * 9000);
      resolve(otp);
    }, 2000);
  }).then((val) => {
    loading.style.display = "none";
    otpBox.innerText = "OTP: " + val;
  });
};

verify.onclick = function () {
  if (input.value == otp) {
    success.style.display = "block";
    error.style.display = "none";
  } else {
    error.style.display = "block";
    success.style.display = "none";
  }
};
