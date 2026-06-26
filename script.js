// Wait for the DOM to fully load before running the script
document.addEventListener("DOMContentLoaded", () => {
    
    const video = document.getElementById("wildlifeVideo");
    const toggleBtn = document.getElementById("videoToggleBtn");

    toggleBtn.addEventListener("click", () => {
        // Check if the video is currently paused (not playing)
        if (video.paused) {
            // If it is NOT playing: Show it (in case it was hidden) and Play it
            video.style.display = "block";
            video.play();
            toggleBtn.textContent = "Hide Video"; 
        } else {
            // If it IS playing: Pause it and Hide it
            video.pause();
            video.style.display = "none";
            toggleBtn.textContent = "Play Video";
        }
    });
    
});