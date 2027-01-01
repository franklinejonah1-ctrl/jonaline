const questions = [
  "What sound reminds you of home?",
  "What are you afraid to say out loud?",
  "Describe the sky above you right now.",
  "What did life teach you this year?",
  "Who do you miss, and why?"
];
const today = Math.floor(Date.now() / 86400000);
document.getElementById("question").textContent = questions[today % questions.length];
let recorder;
let chunks = [];
let recording = false;
const btn = document.getElementById("speakBtn");
const status = document.getElementById("status");
const player = document.getElementById("player");
btn.onclick = async function() {
  if (!recording) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recorder = new MediaRecorder(stream);
      chunks = [];
      recorder.ondataavailable = e => chunks.push(e.data);
      recorder.onstop = function() {
        const blob = new Blob(chunks, { type: "audio/webm" });
        player.src = URL.createObjectURL(blob);
        player.style.display = "block";
        status.textContent = "Your echo is ready. Press play to hear yourself.";
        stream.getTracks().forEach(t => t.stop());
      };
      recorder.start();
      recording = true;
      btn.textContent = "Tap to Stop";
      status.textContent = "Jonaline is listening... speak now.";
    } catch (err) {
      status.textContent = "Microphone blocked. Allow microphone permission.";
    }
  } else {
    recorder.stop();
    recording = false;
    btn.textContent = "Hold to Speak";
  }
};