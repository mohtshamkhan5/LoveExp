var text = "You are the most beautiful part of my life. I cannot imagine my future without you. You are my happiness, my peace, and my forever ❤️";
var index = 0;
function typeWriter(){
    if(index < text.length){
        document.getElementById("message").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter,50);
    }
}
typeWriter();
var noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover",function(){
    var x = Math.random()*window.innerWidth;
    var y = Math.random()*window.innerHeight;
    noBtn.style.left = x+"px";
    noBtn.style.top = y+"px";
});
function acceptLove(){
    document.body.innerHTML = `


<div class="success">

🎉 She Said YES 🎉

<br>

I Love You Forever ❤️

</div>


`;
    createHearts();
}
function createHearts(){
    setInterval(function(){
        var heart = document.createElement("div");
        heart.className="heart";
        heart.innerHTML="❤️";
        heart.style.left=Math.random()*100+"vw";
        heart.style.fontSize=Math.random()*30+"px";
        document.body.appendChild(heart);
        setTimeout(function(){
            heart.remove();
        },6000);
    },300);
}
createHearts();