let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");





let frame = 0;
let ground = 300
let gravitasi = 0.5

let player = {
    maju: {},
    mundur: {},
    x: 0,
    y: ground,
    velocity: 0
};
let gerak = ""





document.addEventListener("keydown", (e) => {
  if (e.key === "d") {
        gerak = "depan"
  }
  if (e.key === "a") {
        gerak = "belakang"
  }
  
  if (e.key === "w") {
      player.velocity = -12
  }


})


document.addEventListener("keyup", (e) => {
    gerak = ""
})


for (let i = 0; i < 7; i++) {
   player.maju[i] = new Image();
   player.maju[i].src =
     `Sprites/Characters/Character 01 - Brazil/Move Forward/Move Forward_${String(i).padStart(3, "0")}.png`;
}


for (let i = 0; i < 9; i++) {
   player.mundur[i] = new Image()
   player.mundur[i].src =  `Sprites/Characters/Character 01 - Brazil/Move Backward/Move Backward_${String(i).padStart(3, "0")}.png`
    
}


function gameManager() {


    player.velocity += gravitasi;
    player.y += player.velocity;

    if (player.y >= ground) {
        player.y = ground;
        player.velocity = 0;
        
    }
    if (gerak === "depan") {
         if (player.maju[frame]?.complete) {
     ctx.clearRect(0, 0, canvas.width, canvas.height);
       
        ctx.drawImage(player.maju[frame], player.x, player.y, 100, 100);
        player.x += 5
    }

    }


    else if (gerak === "belakang") {
        if (player.mundur[frame]?.complete) {
     ctx.clearRect(0, 0, canvas.width, canvas.height);
        player.x -= 5
ctx.save();
ctx.translate(player.x + 100, 0)
ctx.scale(-1, 1)
            ctx.drawImage(player.mundur[frame], 0,player.y,100,100)

            ctx.restore()
        }
    }
   

    frame = (frame + 1) % 10;
    requestAnimationFrame(gameManager);
}





gameManager()
