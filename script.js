let cuteList = ['❤️','💕','💖','💗','🎀','🌸','✨','🥰','💘','☁️','🍼'];

function createItem(){
    let el = document.createElement('div');
    el.className = "love-item";
    el.innerText = cuteList[Math.floor(Math.random() * cuteList.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = (Math.random() * 3 + 2) + "s";
    document.body.appendChild(el);

    setTimeout(()=>{
        el.remove();
    },6000);
}

setInterval(createItem,120);