document.getElementById("contactForm").addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    this.reset();

});

// RGB Background Effect

let rgbEffect;

function startRGB(){

    clearInterval(rgbEffect);

    const portfolio = document.getElementById("portfolio");

    let hue = 0;

    rgbEffect = setInterval(function(){

        portfolio.style.backgroundColor =
        `hsl(${hue},100%,85%)`;

        hue = (hue + 2) % 360;

    },20);

}

document.addEventListener("click", function(){

    const randomColor =
        `rgb(${Math.floor(Math.random()*256)},
             ${Math.floor(Math.random()*256)},
             ${Math.floor(Math.random()*256)})`;

    document.body.style.backgroundColor = randomColor;

});

