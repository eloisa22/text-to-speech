// NEW: load the voice list early
// window.speechSynthesis.getVoices();

function speakText(){

let text = document.getElementById("textInput").value;

if(text === ""){
document.getElementById("status").innerHTML =
"Status: Please enter text first";
return;
}

let speech = new SpeechSynthesisUtterance(text);

speech.lang = "en-US";
speech.rate = 1;
speech.pitch = 1;

// NEW: use the female voice (Microsoft Zira)
//let girlVoice = window.speechSynthesis.getVoices().find(
//voice => voice.name.includes("Zira")
// );

//if(girlVoice){
// speech.voice = girlVoice;
//}

window.speechSynthesis.speak(speech);

document.getElementById("status").innerHTML =
"Speaking: " + text;

}

function clearText(){

document.getElementById("textInput").value = "";

document.getElementById("status").innerHTML =
"Status: Text cleared";

}