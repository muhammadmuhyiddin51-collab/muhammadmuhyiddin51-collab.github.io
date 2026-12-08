const button = document.getElementById("hellobutton");
const intro = document.getElementById("itroduction");
const sayThanks= function() {
   intro.textContent = "Terima kasih atas kunjungannya"
   
}

button.addEventListener("click",sayThanks);