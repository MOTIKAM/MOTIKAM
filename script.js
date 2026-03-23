let songs = [
  "audio/audiomusic1.mp3",
  "audio/audiomusic2.mp3",
  "audio/audiomusic3.mp3"
];

let index = 0;
let audio = document.getElementById("audio");
audio.src = songs[index];

// Vinyle qui tourne
const vinyleIcon = document.getElementById("vinyle");
audio.onplay = () => vinyleIcon.classList.add("rotating");
audio.onpause = () => vinyleIcon.classList.remove("rotating");
audio.onended = () => vinyleIcon.classList.remove("rotating");

// Volume
audio.volume = 0.5;
const volumeControl = document.getElementById('volume');
volumeControl.addEventListener('input', function() {
  audio.volume = this.value;
});

// Play/pause
function playPause(){
  if(audio.paused){ audio.play(); } else { audio.pause(); }
}

// Chanson suivante
function nextSong(){
  index++;
  if(index>=songs.length) index=0;
  audio.src = songs[index];
  audio.play();
}

// Chanson précédente
function prevSong(){
  index--;
  if(index<0) index=songs.length-1;
  audio.src = songs[index];
  audio.play();
}

// Menu vinyle
function toggleMenu(){
  const menu = document.getElementById("vinyle-options");
  menu.style.display = (menu.style.display === "flex") ? "none" : "flex";
}

// Sections info interactives
function showInfo(section){
  const infos = document.querySelectorAll('.info-section');
  infos.forEach(info=>{
    if(info.id==='info-'+section) info.classList.add('active');
    else info.classList.remove('active');
  });
}