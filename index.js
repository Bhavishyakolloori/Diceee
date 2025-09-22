var randomNumber1 = Math.floor(Math.random()*6)+1;

var randomNumber2 = Math.floor(Math.random()*6)+1;

var dicerandomimage1 = "dice"+ randomNumber1 + ".png";

var diceimagepath1 = "images/" + dicerandomimage1;

var dicerandomimage2 = "dice"+ randomNumber2 + ".png";

var diceimagepath2 = "images/" + dicerandomimage2;


var image1 = document.querySelectorAll("img")[0];

image1.setAttribute("src",diceimagepath1);

var image2 = document.querySelectorAll("img")[1];

image2.setAttribute("src",diceimagepath2);

if (randomNumber1 > randomNumber2) {
    document.querySelector("h1").innerHTML = "Player 1 wins 🚩";
}
else if ( randomNumber2 > randomNumber1){
    document.querySelector("h1").innerHTML = "Player 2 wins 🚩";
}
else {
    document.querySelector("h1").innerHTML = "Draw!";
}