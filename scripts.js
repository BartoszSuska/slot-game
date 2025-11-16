const icon_width = 79,
icon_height = 79,
num_icons = 9,
time_per_icon = 100,
indexes = [0, 0, 0],
iconMap = ["banana", "seven", "cherry", "plum", "orange", "bell", "bar", "lemon", "watermelon"],
loopSFX = new Howl({
    src: ['./sfx/slot-machine.mp3', './sfx/slot-machine.wav'],
    volume: 0.5,
    loop: true
}),
winSFX = new Howl({
    src: ['./sfx/win.mp3', './sfx/win.wav'],
    volume: 0.7,
    loop: false
}),
loseSFX = new Howl({
    src: ['./sfx/lose.mp3', './sfx/lose.wav'],
    volume: 0.3,
    loop: false
});

const roll = (reel, offset = 0) => {
    const delta = (offset + 2) * num_icons + Math.round(Math.random() * num_icons);
    const style = getComputedStyle(reel),
    backgroundPositionY = parseFloat(style["background-position-y"]),
    targetBackgroundPositionY = backgroundPositionY + delta * icon_height,
    normTargetBackgroundPositionY = targetBackgroundPositionY % (num_icons * icon_height);
    
    return new Promise((resolve, reject) => {
        reel.style.transition = `background-position-y ${8 + delta * time_per_icon}ms cubic-bezier(.79,-0.16,.31,1.23)`;
        reel.style.backgroundPositionY = `${targetBackgroundPositionY}px`;

        setTimeout(() => {
            reel.style.transition = 'none';
            reel.style.backgroundPositionY = `${normTargetBackgroundPositionY}px`; 
            resolve(delta % num_icons);
        }, 8 + delta * time_per_icon);
    })
};

function rollAll(){
    const reelsList = document.querySelectorAll('.slots > .reel');
    loopSFX.play();

    Promise.all( [...reelsList].map((reel, i) => roll(reel, i)) ).then((deltas) => {
        deltas.forEach((delta, i) => indexes[i] = (indexes[i] + delta)% num_icons);
        indexes.map((index) => {console.log(iconMap[index])});

        loopSFX.stop();

        //check win conditions
        if (indexes[0] === indexes[1] || indexes[0] === indexes[2] || indexes[1] === indexes[2]){
            winSFX.play();
            console.log("You win a small prize!");
        }
        else if(indexes[0] === indexes[1] === indexes[2]){
            winSFX.play();
            console.log("JACKPOT!!!");
        }
        else{
            loseSFX.play();
            console.log("You lose. Try again!");
        }

        setTimeout(rollAll, 5000);
    });
}

rollAll();