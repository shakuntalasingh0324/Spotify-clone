const songs = [
  {
    songName: 'Song One',
    filePath: 'songs/song1.mp3'
  },
  {
    songName: 'Song Two',
    filePath: 'songs/song2.mp3'
  }
];

let songIndex = 0;
let audioElement = new Audio(songs[songIndex].filePath);

const masterPlay = document.getElementById('masterPlay');
const progressBar = document.getElementById('progressBar');
const currentSong = document.getElementById('currentSong');
const songItemPlays = document.querySelectorAll('.songItemPlay');
const next = document.getElementById('next');
const previous = document.getElementById('previous');

function updateSongInfo() {
  currentSong.textContent = songs[songIndex].songName;
}

function resetSongIcons() {
  songItemPlays.forEach((icon) => {
    icon.classList.remove('fa-pause');
    icon.classList.add('fa-play');
  });
}

function playSong(index) {
  songIndex = index;
  audioElement.src = songs[songIndex].filePath;
  audioElement.currentTime = 0;
  audioElement.play();

  masterPlay.classList.remove('fa-play');
  masterPlay.classList.add('fa-pause');

  resetSongIcons();
  songItemPlays[songIndex].classList.remove('fa-play');
  songItemPlays[songIndex].classList.add('fa-pause');

  updateSongInfo();
}

masterPlay.addEventListener('click', () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterPlay.classList.remove('fa-play');
    masterPlay.classList.add('fa-pause');
  } else {
    audioElement.pause();
    masterPlay.classList.remove('fa-pause');
    masterPlay.classList.add('fa-play');
  }
});

audioElement.addEventListener('timeupdate', () => {
  if (!isNaN(audioElement.duration)) {
    const progress = (audioElement.currentTime / audioElement.duration) * 100;
    progressBar.value = progress;
  }
});

progressBar.addEventListener('input', () => {
  if (!isNaN(audioElement.duration)) {
    audioElement.currentTime =
      (progressBar.value / 100) * audioElement.duration;
  }
});

songItemPlays.forEach((icon) => {
  icon.addEventListener('click', (e) => {
    const index = parseInt(e.target.dataset.index);
    playSong(index);
  });
});

next.addEventListener('click', () => {
  songIndex = (songIndex + 1) % songs.length;
  playSong(songIndex);
});

previous.addEventListener('click', () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  playSong(songIndex);
});

audioElement.addEventListener('ended', () => {
  songIndex = (songIndex + 1) % songs.length;
  playSong(songIndex);
});

updateSongInfo();
