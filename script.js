

// Selectors
const video = document.getElementById('video');
const play = document.getElementById('play');
const stop = document.getElementById('stop');
const progress = document.getElementById('progress');
const timestamp = document.getElementById('timestamp');

// Event Listeners
video.addEventListener('click', toggleVideoStatus);
video.addEventListener('pause', updatePlayIcon);
video.addEventListener('play', updatePlayIcon);
video.addEventListener('timeupdate', updateProgress);

play.addEventListener('click', toggleVideoStatus);
stop.addEventListener('click', stopVideo);
progress.addEventListener('input', setVideoProgress);

// Play and Pause
function toggleVideoStatus() {
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}

// Update Play Icon
function updatePlayIcon() {
    if (video.paused) {
        play.innerHTML = '<i class="fa fa-play fa-2x"></i>';
    } else {
        play.innerHTML = '<i class="fa fa-pause fa-2x"></i>';
    }
}

// Stop Video
function stopVideo() {
    video.currentTime = 0;
    video.pause();
}

// Update Progress
function updateProgress() {
    if (!video.duration) {
        return;
    }

    const percentage = (video.currentTime / video.duration) * 100;
    progress.value = percentage;

    let minutes = Math.floor(video.currentTime / 60);
    let seconds = Math.floor(video.currentTime % 60);

    if (minutes < 10) {
        minutes = '0' + minutes;
    }

    if (seconds < 10) {
        seconds = '0' + seconds;
    }

    timestamp.innerHTML = minutes + ':' + seconds;
}

// Set Video Progress
function setVideoProgress() {
    if (video.duration) {
        video.currentTime = (progress.value * video.duration) / 100;
    }
}
