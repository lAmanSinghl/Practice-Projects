let currentSong = new Audio();
let songs;
let currFolder;
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}
async function getFolder() {
   let a = await fetch(`http://127.0.0.1:5500/songs`);

    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;

    let anchors = div.getElementsByTagName("a")
    let folder;
     let array = Array.from(anchors)
    
     for (let index = 0; index < array.length; index++) {
        const e = array[index];
        if (e.href.includes("/songs/")) {
            folder = (e.href.split("/").slice(-2))
            
            return folder[1]
           
            
        }
     }
    
    
}
async function getSongs(folder) {
    currFolder = folder;
    let a = await fetch(`http://127.0.0.1:5500/songs/${currFolder}/`);
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split("320%20Kbps")[0].split(`/songs/${folder}/`)[1])
        }
    }
    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0]
    songUL.innerHTML = ""
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `<li>
                            <img class="invert"src="images/music.svg" alt="">
                            <div class="info">
                                <div>${song.replaceAll("%20", " ")}</div>
                                <div>Harry</div>
                            </div>
                            <div class="playNow">
                                <span>Play now</span>
                            <img src="images/play.svg" class="invert" alt="">
                            </div>
                         
                           </li>`;
    }
    // play the first song
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            play.src = "images/pause.svg";
            // e.querySelectorAll(".invert")[1].src="images/pause.svg";
            playMusic(e.querySelector(".info").firstElementChild.innerHTML)
        })
    })
    return songs

}
const playMusic = (track, pause = false) => {
    //    let audio=new Audio("/SpotifyClone/songs/"+track+"%20320%20Kbps.mp3")
    currentSong.src = `/songs/${currFolder}/` + track + "320%20Kbps.mp3"
    if (!pause) {
        currentSong.play()
    }
    document.querySelector(".songInfo").innerHTML = decodeURI(track)
    document.querySelector(".songTime").innerHTML = "00:00 / 00:00"
}
async function displayAlbums() {
    let a = await fetch(`http://127.0.0.1:5500/songs`);

    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;

    let anchors = div.getElementsByTagName("a")
    let cardContainer = document.querySelector(".cardContainer")
    let array = Array.from(anchors)
    for (let index = 0; index < array.length; index++) {
        const e = array[index];
        if (e.href.includes("/songs/")) {
            let folder = (e.href.split("/").slice(-2)[1])
         
            let a = await fetch(`http://127.0.0.1:5500/songs/${folder}/info.json`);
            let response = await a.json();

            cardContainer.innerHTML = cardContainer.innerHTML + `<div class="card"data-folder="${folder}">
                        <div class="play">
                            <svg width="48" height="48" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">

                                <circle cx="50" cy="50" r="45" fill="#00d64f" />


                                <polygon points="40,30 70,50 40,70" fill="black" />
                            </svg>

                        </div>
                        <img src="http://127.0.0.1:5500/songs/${folder}/${response.imgsrc}" alt="not">
                        <h2>${response.title}</h2>
                        <p>${response.description}</p>`
        }
    }
    Array.from(document.getElementsByClassName("card")).forEach(e => {
        e.addEventListener("click", async item => {
            songs = await getSongs(item.currentTarget.dataset.folder);
            playMusic(songs[0])
            play.src = "images/pause.svg"
        })
    })
    return songs
}

async function main() {
   
    //GET the list of songs
    await getSongs(await getFolder());
    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
        currentSong.volume = parseInt(e.target.value) / 100
        if(currentSong!=0){
            document.querySelector(".vol>img").src = document.querySelector(".vol>img").src.replaceAll("mute.svg", "volume.svg")
        }
    })
    //Display all the albums

    displayAlbums();
   
      
  


    playMusic(songs[0], true)



    //Attach an event listener to play next and previous
    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play()

            play.src = "images/pause.svg"
        } else {
            currentSong.pause()
            play.src = "images/play.svg"
        }
    })
    // listen for timeupdate event
    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".songTime").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`;
        document.querySelector(".circle").style.left = (((currentSong.currentTime) / currentSong.duration) * 100) - 1 + "%";
    })
    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%"
        currentSong.currentTime = ((currentSong.duration) * percent) / 100;
    })
    //get bounding rect batata hai page me tum kaha ho

    // Add an event listner for hamburger
    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0";
    })
    // add an event listner for hamburge
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-120%"
    })
    //add event listener to previous and next
    previous.addEventListener("click", () => {
        currentSong.pause();
        let index = songs.indexOf(currentSong.src.split("320%20Kbps")[0].split(`/songs/${currFolder}/`)[1])

        if ((index - 1) >= 0) {
            playMusic(songs[index - 1])
            play.src = "images/pause.svg"
        } else {
            playMusic(songs[index])
            play.src = "images/pause.svg"
        }

    })
    let index
    next.addEventListener("click", () => {
        currentSong.pause();
        index = songs.indexOf(currentSong.src.split("320%20Kbps")[0].split(`/songs/${currFolder}/`)[1])

        if ((index + 1) < songs.length) {
            index++;

            playMusic(songs[index])
            play.src = "images/pause.svg"
        } else {
            playMusic(songs[index])
            play.src = "images/pause.svg"
        }
    })
    // Add eventlistner to mute the track
    document.querySelector(".vol>img").addEventListener("click", (e) => {


        if (e.target.src.includes("volume.svg")) {
            e.target.src = e.target.src.replaceAll("volume.svg", "mute.svg");
            currentSong.volume = 0;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 0
        } else {
            currentSong.volume = 0.1;
            e.target.src = e.target.src.replaceAll("mute.svg", "volume.svg")
            document.querySelector(".range").getElementsByTagName("input")[0].value = 10
        }
    })

}


main();
