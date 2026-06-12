let lastSong;
let globalElement;
const songsData = [
    {
        id: "201",
        name: "Gira Gira Gira",
        artist_name: "Dear Comrade",
        audio: "Gira Gira Gira - SenSongsMp3.Co.mp3",
        duration: 282, 
        album_name: "Dear Comrade"
    },
    {
        id: "202",
        name: "Kadalalle",
        artist_name: "Sid Sriram, Aishwarya Ravichandran",
        audio: "Kadalalle - SenSongsMp3.Co.mp3",
        duration: 261,
        album_name: "Dear Comrade"
    },
    {
        id: "203",
        name: "Nee Neeli Kannullona",
        artist_name: "Sid Sriram",
        audio: "Nee Neeli Kannullona - SenSongsMp3.Co.mp3",
        duration: 231,
        album_name: "Aakasam Nee Haddu Raa"
    },
    {
        id: "204",
        name: "O Kalala Kathala",
        artist_name: "Sid Sriram",
        audio: "O Kalala Kathala - SenSongsMp3.Co.mp3",
        duration: 195,
        album_name: "Dear Comrade"
    },
    {
        id: "205",
        name: "Yetu Pone",
        artist_name: "Kaala Bhairava",
        audio: "Yetu Pone - SenSongsMp3.Co.mp3",
        duration: 228,
        album_name: "Dear Comrade"
    }
];

let currentAudio = new Audio();
let playButton = document.querySelector('.songbuttons .play');
let prevButton = document.querySelector('.songbuttons .previous');
let nextButton = document.querySelector('.songbuttons .next');
let time = document.querySelector('.songbuttons p');
const seekbar = document.querySelector(".seekbar");
const currentTimeDisplay = document.querySelector(".currentTime");
const totalDurationDisplay = document.querySelector(".totalTime");

function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = Math.floor(seconds % 60);
    
    let formattedMinutes = String(minutes).padStart(2, '0');
    let formattedSeconds = String(remainingSeconds).padStart(2, '0');
    
    return `${formattedMinutes}:${formattedSeconds}`;
}

function renderLocalSongs(songs) {
    let str = "";
    for (let i = 0; i < songs.length; i++) {
        str += `
        <li data-name="${songs[i].name}">
            <img class="invert" src="music.svg" alt="" width="25px">
            <div class="details">
                <p class="name">${songs[i].name}</p>
                <p class="artist">${songs[i].artist_name}</p> 
            </div>
            <div class="playButton">
                <p>Play now</p>
                <img class="invert play normal" src="play.svg" alt="" width="25px">
                <img class="invert pause hidden" src="pause.svg" alt="" width="25px">
            </div>
        </li>`;
    }
    
    let targetUl = document.querySelector('.songs ul');
    if (targetUl) {
        targetUl.innerHTML = str;
        console.log("UI updated instantly using local array data!");
    } else {
        console.error("Could not find '.songs ul' in your HTML structure.");
    }
}

function syncLibraryUI(action) {
    if (!currentAudio.src) return;

    let currentSrcFile = decodeURIComponent(currentAudio.src).split('/').pop();

    document.querySelectorAll(".songs ul li").forEach(li => {
        let songNameElement = li.querySelector(".details .name");
        let matchedSong = songsData.find(s => s.name === songNameElement.innerText);
        
        if (matchedSong && matchedSong.audio === currentSrcFile) {
            let rowPlayBtn = li.querySelector(".playButton .play");
            let rowPauseBtn = li.querySelector(".playButton .pause");

            if (!rowPlayBtn || !rowPauseBtn) return;

            if (action === "play") {
                rowPlayBtn.classList.remove("normal");
                rowPlayBtn.classList.add("hidden");
                rowPauseBtn.classList.remove("hidden");
                rowPauseBtn.classList.add("normal");
            } else if (action === "pause") {
                rowPlayBtn.classList.remove("hidden");
                rowPlayBtn.classList.add("normal");
                rowPauseBtn.classList.remove("normal");
                rowPauseBtn.classList.add("hidden");
            }
        }
    });
}

function checkButtons(){

    if(decodeURIComponent(currentAudio.src).endsWith(songsData[0].audio)){
        console.log("1st song")
        prevButton.classList.add('hidden');
        nextButton.classList.remove('hidden');
    }
    
    else if(decodeURIComponent(currentAudio.src).endsWith(songsData[songsData.length -1].audio)){
        nextButton.classList.add('hidden')
        prevButton.classList.remove('hidden');
    }
    
    else{
        nextButton.classList.remove('hidden');
        prevButton.classList.remove('hidden');
    }
}

function playSong() {

    checkButtons();

    currentAudio.addEventListener("ended", () => {
    console.log("Song finished! Triggering Autoplay...");
    let currentSrcFile = decodeURIComponent(currentAudio.src).split('/').pop();
    let currentIndex = songsData.findIndex(song => song.audio === currentSrcFile);
    let nextIndex = currentIndex + 1;
    if (nextIndex >= songsData.length) {
        nextIndex = 0; 
        console.log("Playlist finished, looping back to track 1.");
    }
    syncLibraryUI("pause")
    let nextSong = songsData[nextIndex];

    // 4. Update your master text display if you have one

    // 5. Swap the hardware audio source and play
    currentAudio.pause();
    currentAudio.preload = "auto";
    currentAudio.src = nextSong.audio;
    currentAudio.load();
    syncLibraryUI("play")
    currentAudio.play().catch(e => console.log("Autoplay stream blocked securely."));
    checkButtons()

})
    currentAudio.addEventListener("timeupdate", () => {
    
    if (!currentAudio.duration) return;
    seekbar.max = currentAudio.duration;
    seekbar.value = currentAudio.currentTime;
    if (currentTimeDisplay) {
        totalDurationDisplay.innerText = formatTime(currentAudio.duration);
        currentTimeDisplay.innerText = formatTime(currentAudio.currentTime)+'/';
    }
});
    seekbar.addEventListener("input", () => {
        currentAudio.currentTime = seekbar.value;
    });

    let songNames = Array.from(document.querySelectorAll(".songs ul li .details .name"), 
        element => element.innerText
    );

    playButton.addEventListener("click", () => {


        if (currentAudio.src && !currentAudio.paused) {
            playButton.src = "play.svg";
            currentAudio.pause();
            syncLibraryUI("pause");
        }
        else if (currentAudio.src && currentAudio.paused) {
            playButton.src = "pause.svg";
            currentAudio.play().catch(e => console.log("Asynchronous play state transition handled safely."));
            syncLibraryUI("play");
        }
        else if (!currentAudio.src) {
            prevButton.classList.add('hidden');
            playButton.src = "pause.svg";
            time.innerText = formatTime(songsData[0].duration);
            currentAudio.preload = "auto";
            currentAudio.src = songsData[0].audio;
            currentAudio.load();
            currentAudio.play().catch(e => console.log("Asynchronous play state transition handled safely."));
            
            let firstRow = document.querySelector(".songs ul li");
            if (firstRow) {
                let btn1 = firstRow.querySelector(".playButton .play");
                let btn2 = firstRow.querySelector(".playButton .pause");
                if (btn1 && btn2) {
                    btn1.classList.remove("normal"); btn1.classList.add("hidden");
                    btn2.classList.remove("hidden"); btn2.classList.add("normal");
                }
            }
        }
    });
    prevButton.addEventListener("click",(event)=>{
            console.log(event)
            let currentSrcFile = decodeURIComponent(currentAudio.src).split('/').pop();
            let activeSongObject = songsData.find(song => song.audio === currentSrcFile);
            let matchedSong = songsData.find(songObj => songObj.name === activeSongObject.name);
            console.log(activeSongObject.name)
            let index = songsData.indexOf(matchedSong)
            console.log(index);
            currentAudio.pause();
            syncLibraryUI("pause") 
            currentAudio.preload = "auto";
            currentAudio.src = songsData[index-1].audio; 
            currentAudio.load();
            checkButtons()
            playButton.src = "pause.svg";
            syncLibraryUI("play");
            currentAudio.play().catch(e => console.log("Asynchronous play state transition handled safely."));
    })
    nextButton.addEventListener("click",(event)=>{
            console.log(event)
            let currentSrcFile = decodeURIComponent(currentAudio.src).split('/').pop();
            let activeSongObject = songsData.find(song => song.audio === currentSrcFile);
            let matchedSong = songsData.find(songObj => songObj.name === activeSongObject.name);
            console.log(activeSongObject.name)
            let index = songsData.indexOf(matchedSong)
            console.log(index);
            currentAudio.pause();
            syncLibraryUI("pause") 
            currentAudio.preload = "auto";
            currentAudio.src = songsData[index+1].audio; 
            currentAudio.load();
            checkButtons()
            playButton.src = "pause.svg";
            syncLibraryUI("play");
            currentAudio.play().catch(e => console.log("Asynchronous play state transition handled safely."));
    })

    document.querySelectorAll(".songs ul li .playButton img").forEach(item => {
        item.addEventListener("click", (event) => {
            let element = event.target.closest("li");
            globalElement=element;
            if (!element) return; 
            
            let song = element.querySelector(".details .name");
            lastSong = song;
            let btn1 = element.querySelector(".playButton .play");
            let btn2 = element.querySelector(".playButton .pause");

            let matchedSong = songsData.find(songObj => songObj.name === song.innerText);
            
            if (matchedSong) {
                if (!decodeURIComponent(currentAudio.src).endsWith(matchedSong.audio)) {
                    currentAudio.pause(); 
                    currentAudio.preload = "auto";
                    currentAudio.src = matchedSong.audio; 
                    currentAudio.load(); 
                    checkButtons();


                    
                    document.querySelectorAll(".playButton .play").forEach(p => {
                        p.classList.add("normal");
                        p.classList.remove("hidden");
                    });
                    document.querySelectorAll(".playButton .pause").forEach(p => {
                        p.classList.add("hidden");
                        p.classList.remove("normal");
                    });
                }
                
                if (btn1.classList.contains("normal")) {
                    time.innerText = formatTime(matchedSong.duration);
                    console.log("Playing track: " + matchedSong.name);
                    playButton.src = "pause.svg";
                    syncLibraryUI("play");
                    currentAudio.play().catch(e => console.log("Asynchronous play state transition handled safely."));
                }
                else if (btn1.classList.contains("hidden")) {
                    console.log("Pausing track: " + matchedSong.name);
                    playButton.src = "play.svg";
                    syncLibraryUI("pause");
                    currentAudio.pause(); 
                }
            }
        });
    });
}

renderLocalSongs(songsData);
playSong();