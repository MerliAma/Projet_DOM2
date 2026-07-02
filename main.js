document.addEventListener("DOMContentLoaded",function(){
    colorBox=document.getElementById("color-box")
    colorbtn=document.getElementById("change-color-btn")

    colorbtn.addEventListener("click",getRandomColor)

    //Ma fonction pour générer une couleur aléatoire
    function getRandomColor(){
        if(colorBox && colorbtn){
            var NewColor= "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
            colorBox.style.backgroundColor=NewColor;
        }
    }
})
