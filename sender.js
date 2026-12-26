

const support = document.getElementById("support");
const shareBtn = document.getElementById("shareBtn");
const stopBtn = document.getElementById("stopBtn");
const preview = document.getElementById("preview");
const message = document.getElementById("message");

let screenStream = null;

if (!window.isSecureContext) {
    support.textContent = "HTTPS connection required.";
} else if (
    navigator.mediaDevices &&
    navigator.mediaDevices.getDisplayMedia
) {
    support.textContent = "Screen sharing API detected.";
} else {
    support.textContent =
        "Screen sharing is not supported in this browser.";
}

shareBtn.addEventListener("click", async () => {
    if (!navigator.mediaDevices?.getDisplayMedia) {
        message.textContent = "Browser does not support screen sharing.";
        return;
    }

    try {
        screenStream = await navigator.mediaDevices.getDisplayMedia({
            video: true,
            audio: false
        });

        preview.srcObject = screenStream;
        message.textContent = "Screen sharing active.";

        screenStream.getVideoTracks()[0].addEventListener(
            "ended", stopSharing
        );

    } catch (error) {
        message.textContent = "Sharing cancelled or unavailable.";
        console.error(error);
    }
});

function stopSharing() {
    if (screenStream) {
        screenStream.getTracks().forEach(track => track.stop());
        screenStream = null;
    }

    preview.srcObject = null;
    message.textContent = "Screen sharing stopped.";
}

stopBtn.addEventListener("click", stopSharing);
