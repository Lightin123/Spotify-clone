const songsData = [
    {
        id: "201",
        name: "Gira Gira Gira",
        artist_name: "Dear Comrade",
        audio: "Gira Gira Gira - SenSongsMp3.Co.mp3", // Matches your filename exactly
        duration: 282, 
        album_name: "Dear Comrade"
    },
    {
        id: "202",
        name: "Kadalalle",
        artist_name: "Sid Sriram, Aishwarya Ravichandran",
        audio: "Kadalalle - SenSongsMp3.Co.mp3", // Matches your filename exactly
        duration: 261,
        album_name: "Dear Comrade"
    },
    {
        id: "203",
        name: "Nee Neeli Kannullona",
        artist_name: "Sid Sriram",
        audio: "Nee Neeli Kannullona - SenSongsMp3.Co.mp3", // Matches your filename exactly
        duration: 231,
        album_name: "Aakasam Nee Haddu Raa"
    },
    {
        id: "204",
        name: "O Kalala Kathala",
        artist_name: "Sid Sriram",
        audio: "O Kalala Kathala-SenSongsMp3.Co.mp3", // Note: No spaces around the hyphen here to match your file!
        duration: 195,
        album_name: "Dear Comrade"
    },
    {
        id: "205",
        name: "Yetu Pone",
        artist_name: "Kaala Bhairava",
        audio: "Yetu Pone - SenSongsMp3.Co.mp3", // Matches your filename exactly
        duration: 228,
        album_name: "Dear Comrade"
    }
];

// Helper function to render songs cleanly into your sidebar
function renderLocalSongs(songs) {
    let str = "";
    
    for (let i = 0; i < songs.length; i++) {
        str += `
        <li>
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


// A single, permanent media pipeline in the global execution scope
let currentAudio = new Audio();

function playSong(){
    let songNames = Array.from(document.querySelectorAll(".songs ul li .details .name"), 
        element => element.innerText
    );
    
    document.querySelectorAll(".songs ul li .playButton img").forEach(item => {
        item.addEventListener("click", (event) => {
            // Find the exact list row wrapper container safely
            let element = event.target.closest("li");
            if (!element) return; 
            
            let song = element.querySelector(".details .name");
            let btn1 = element.querySelector(".playButton .play");
            let btn2 = element.querySelector(".playButton .pause");

            let matchedSong = songsData.find(songObj => songObj.name === song.innerText);
            
            if (matchedSong) {
                // STEP 1: INTERCEPT CHANGING TO A COMPLETELY NEW TRACK
                if (!decodeURIComponent(currentAudio.src).endsWith(matchedSong.audio)) {
                    currentAudio.pause(); // Stop old music track instantly
                    currentAudio.preload = "auto";
                    currentAudio.src = matchedSong.audio; // Swap the track file source parameter
                    currentAudio.load(); // Flush audio engine pipelines cleanly
                    
                    // UI SYNCHRONIZATION: Reset all other row icons back to a play state
                    document.querySelectorAll(".playButton .play").forEach(p => {
                        p.classList.add("normal");
                        p.classList.remove("hidden");
                    });
                    document.querySelectorAll(".playButton .pause").forEach(p => {
                        p.classList.add("hidden");
                        p.classList.remove("normal");
                    });
                }

                // STEP 2: TOGGLE PLAY OR PAUSE OPERATIONS
                if (btn1.classList.contains("normal")) {
                    console.log("Playing track: " + matchedSong.name);
                    btn1.classList.remove("normal");
                    btn1.classList.add("hidden");
                    btn2.classList.remove("hidden");
                    btn2.classList.add("normal");
                    
                    // Trigger sound stream execution and catch background interruptions safely
                    currentAudio.play().catch(e => console.log("Asynchronous play state transition handled safely."));
                }
                else if (btn1.classList.contains("hidden")) {
                    console.log("Pausing track: " + matchedSong.name);
                    btn1.classList.remove("hidden");
                    btn1.classList.add("normal");
                    btn2.classList.remove("normal");
                    btn2.classList.add("hidden");
                    
                    currentAudio.pause(); // Hold the current sound stream execution frames
                }
            }
        });
    });
}

// Automatically kickstart the UI rendering as soon as script runs
renderLocalSongs(songsData);
playSong();