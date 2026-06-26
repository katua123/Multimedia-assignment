document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('wildlifeVideo');
    const toggleBtn = document.getElementById('toggleBtn');

    toggleBtn.addEventListener('click', () => {
        // If the video is currently hidden
        if (video.classList.contains('hidden')) {
            video.classList.remove('hidden'); // Show it
            video.play();                     // Play it
            toggleBtn.textContent = 'Hide Video';
        } 
        // If the video is visible but paused
        else if (video.paused) {
            video.play();                     // Play it
        } 
        // If the video is visible and currently playing
        else {
            video.classList.add('hidden');    // Hide it
            video.pause();                    // Pause it so it doesn't play in the background
            toggleBtn.textContent = 'Show & Play Video';
        }
    });
});