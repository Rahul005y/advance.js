document.getElementById("tossBtn").addEventListener("click", tossCoin);

function tossCoin() {
    document.getElementById("result").textContent = "Tossing... ⏳";

    let coinPromise = new Promise(function(resolve, reject) {
        
        setTimeout(() => {
            let random = Math.random(); // 0 to 1

            if (random > 0.5) {
                resolve("HEADS 🎉");
            } else {
                reject("TAILS ❌");
            }
        }, 1500); // 1.5 sec delay
    });

    coinPromise
        .then(function(msg) {
            document.getElementById("result").textContent = msg;
        })
        .catch(function(err) {
            document.getElementById("result").textContent = err;
        });
}
