//what makes the text on the tab itself scroll!!
let title = "Legend of Zelda: Four Swords Manga Shrine  ";
let position = 0;

function scrollTitle() {
    document.title =
        title.substring(position) + title.substring(0, position);

    position = (position + 1) % title.length;
}

setInterval(scrollTitle, 200);

//this is for the character selector!
//now you can always put your own art of them in--I really struggled finding good pictures for them for this--so change what you want!!
const characters = [
  {
    name: "GREEN",
    description: "The courageous & determined---trying to hold everyone together",
    image: "https://nogginzmart.discount/catbox%20aint%20working/fourswords/greenlink(manga).webp"
  },
  {
    name: "BLUE",
    description: "The stubbon & combative--- best not get in his way",
    image: "https://nogginzmart.discount/catbox%20aint%20working/fourswords/bluelink(manga).webp"
  },
  {
    name: "RED",
    description: "The naive but kindhearted--- never far from the others",
    image: "https://nogginzmart.discount/catbox%20aint%20working/fourswords/redlink(manga).webp"
  },
  {
    name: "VIO",
    description: "The intelligent & suave--- finds it hard to believe they're related to the rest",
    image: "https://nogginzmart.discount/catbox%20aint%20working/fourswords/purplelink(manga).webp"
  },
  {
    name: "PRINCESS ZELDA",
    description: "The Princess of Hyrule---kind & bright",
    image: "https://nogginzmart.discount/catbox%20aint%20working/fourswords/princesszelda(manga).jpg",
  },
  {
    name:"SHADOW LINK",
    description:"The mischevious & volitile--- steadfast in his goals but fickle in his loyalties",
    image:"https://nogginzmart.discount/catbox%20aint%20working/fourswords/shadowlink(manga).png",
  }
];

let currentCharacter = 0;

const image = document.getElementById("character-img");
const name = document.getElementById("character-name");
const description = document.getElementById("character-description");
const number = document.getElementById("character-number");

function showCharacter() {
  const character = characters[currentCharacter];

  image.src = character.image;
  name.textContent = character.name;
  description.textContent = character.description;

  number.textContent =
    `0${currentCharacter + 1} / 06`;
}

document.getElementById("next").onclick = () => {
  currentCharacter++;

  if (currentCharacter >= characters.length) {
    currentCharacter = 0;
  }

  showCharacter();
};

document.getElementById("prev").onclick = () => {
  currentCharacter--;

  if (currentCharacter < 0) {
    currentCharacter = characters.length - 1;
  }

  showCharacter();
};

//monsieurdoll audio player!! you don't have to keep it, & I've tried to remove the autoplaying function on it! 
// initiate variables
let track_name = document.querySelector(".songtitle");

let playpause_btn = document.querySelector(".playpause-track");
let next_btn = document.querySelector(".next-track");
let prev_btn = document.querySelector(".prev-track");

let seek_slider = document.querySelector(".seek_slider");
let curr_time = document.querySelector(".current-time");
let total_duration = document.querySelector(".total-duration");
let track_index = 0;
let isPlaying = false;
let updateTimer;

// create new audio element
let curr_track = document.getElementById("music");

//
// DEFINE YOUR SONGS HERE!!!!!
// MORE THAN FOUR SONGS CAN BE ADDED!!
// JUST ADD ANOTHER BRACKET WITH NAME AND PATH
// CATBOX.MOE IS RECOMMENDED FOR UPLOADING MP3 FILES
let track_list = [
  {
    name: "Select - The Legend of Zelda Four Swords Adventures OST",
    path: "https://file.garden/anM3NRKssQGmKFsm/four%20swords/Select%20-%20The%20Legend%20of%20Zelda%20Four%20Swords%20Adventures%20OST.ogg",
  },
  {
    name:"Field - The Legend of Zelda Four Swords Adventures OST",
    path:"https://file.garden/anM3NRKssQGmKFsm/four%20swords/Field%20-%20The%20Legend%20of%20Zelda%20Four%20Swords%20Adventures.mp3",
  },
  {
    name:"Maiden Rescue - The Legend of Zelda Four Swords Adventures OST",
    path:"https://file.garden/anM3NRKssQGmKFsm/four%20swords/Maiden%20Rescue%20-%20The%20Legend%20of%20Zelda%20Four%20Swords%20Adventures%20OST.ogg",
  },
  {
    name:"Desert - The Legend of Zelda Four Swords Adventures OST",
    path:"https://file.garden/anM3NRKssQGmKFsm/four%20swords/Desert%20-%20The%20Legend%20of%20Zelda%20Four%20Swords%20Adventures%20OST.mp3",
  },
];
//
//
//
//
// the default volume of the song feel free to change

function loadTrack(track_index) {
  clearInterval(updateTimer);
  resetValues();

  // load a new track
  curr_track.src = track_list[track_index].path;
  curr_track.load();

  // update details of the track
  track_name.textContent =
    "playing " +
    (track_index + 1) +
    " of " +
    track_list.length +
    ": " +
    track_list[track_index].name;

  // set an interval of 1000 milliseconds for updating the seek slider
  updateTimer = setInterval(seekUpdate, 1000);

  // move to the next track if the current one finishes playing
  curr_track.addEventListener("ended", nextTrack);
}

// reset values
function resetValues() {
  curr_time.textContent = "0:00";
  total_duration.textContent = "0:00";
  seek_slider.value = 0;
}

// checks if song is playing
function playpauseTrack() {
  if (!isPlaying) playTrack();
  else pauseTrack();
}

// plays track when play button is pressed
function playTrack() {
  curr_track.play();
  isPlaying = true;

  // replace icon with the pause icon
  playpause_btn.innerHTML =
    "<img class='ctrlimg'  src='https://file.garden/Zztv0a9yEhr5pmEq/pause.png'></img>";
}

// pauses track when pause button is pressed
function pauseTrack() {
  curr_track.pause();
  isPlaying = false;

  // replace icon with the play icon
  playpause_btn.innerHTML =
    "<img class='ctrlimg'  src='https://file.garden/Zztv0a9yEhr5pmEq/play.png'></img>";
}

// moves to the next track
function nextTrack() {
  if (track_index < track_list.length - 1) track_index += 1;
  else track_index = 0;
  loadTrack(track_index);
  playTrack();
}

// moves to the previous track
function prevTrack() {
  if (track_index > 0) track_index -= 1;
  else track_index = track_list.length;
  loadTrack(track_index);
  playTrack();
}

// seeker slider
function seekTo() {
  seekto = curr_track.duration * (seek_slider.value / 100);
  curr_track.currentTime = seekto;
}

function seekUpdate() {
  let seekPosition = 0;

  // check if the current track duration is a legible number
  if (!isNaN(curr_track.duration)) {
    seekPosition = curr_track.currentTime * (100 / curr_track.duration);
    seek_slider.value = seekPosition;

    // calculate the time left and the total duration
    let currentMinutes = Math.floor(curr_track.currentTime / 60);
    let currentSeconds = Math.floor(
      curr_track.currentTime - currentMinutes * 60,
    );
    let durationMinutes = Math.floor(curr_track.duration / 60);
    let durationSeconds = Math.floor(
      curr_track.duration - durationMinutes * 60,
    );

    // adding a zero to the single digit time values
    if (currentSeconds < 10) {
      currentSeconds = "0" + currentSeconds;
    }
    if (durationSeconds < 10) {
      durationSeconds = "0" + durationSeconds;
    }
    if (currentMinutes < 10) {
      currentMinutes = currentMinutes;
    }
    if (durationMinutes < 10) {
      durationMinutes = durationMinutes;
    }

    curr_time.textContent = currentMinutes + ":" + currentSeconds;
    total_duration.textContent = durationMinutes + ":" + durationSeconds;
  }
}

// load the first track in the tracklist
loadTrack(track_index);

