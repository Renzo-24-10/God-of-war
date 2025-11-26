var img = ["IMG/kratos1.jpeg","IMG/kratos2.jpeg","IMG/kratos3.jpeg"]
var index = 0;

setInterval(function() {
    index++;
    if (index >= img.length) {
        index = 0;
    }
    document.getElementById("carrusel").src = img[index];
}, 3000);