console.log("1. Script loaded completely. About to call getSongs()...");

async function getSongs() {
    console.log("2. Inside getSongs()! The function has successfully started.");
    try {
        console.log("3. About to attempt the fetch request...");
        
        let res = await fetch("https://api.jamendo.com/v3.0/tracks/?client_id=6f84b345&format=json&limit=5");
        
        console.log("4. Fetch finished! Parsing JSON...");
        let data = await res.json();
        
        console.log("5. API Raw Data:", data);

        let songs = data.results;

        if (!songs || songs.length === 0) {
            console.error("API did not return any songs.");
            return;
        }

        let audio = new Audio(songs[0].audio);
        audio.addEventListener("loadeddata", () => {
            console.log("First song duration loaded:", audio.duration);
        });
        
        let str = "";
        for (let i = 0; i < songs.length; i++) {
            str += `
                <li class="flex">
                    <img class="invert" src="music.svg" alt="" width="25px">
                    <div class="details flex">
                        <p class="name">${songs[i].name}</p>
                        <p class="artist">${songs[i].artist_name}</p> 
                    </div>
                    <div class="playButton flex" style="gap: 10px;">
                        <p>Play now</p>
                        <img class="invert" src="play.svg" alt="" width="25px">
                    </div>
                </li>`;
        }

        let targetUl = document.querySelector('.songs ul');
        targetUl.innerHTML = str;
    } catch (error) {
        console.error("The script broke inside the catch block:", error);
    }
}
getSongs();
