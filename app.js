console.log("Welcome to Spotify");

//Initialize the variables
let songIndex =0;
let audioElement = new Audio('1.mp3');
let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar"); 

let songs=[
    {songName: "Salam-e-Ishq",filePath:"",coverPath:""},
    {songName: "Salam-e-Ishq",filePath:"",coverPath:""},
    {songName: "Salam-e-Ishq",filePath:"",coverPath:""},
    {songName: "Salam-e-Ishq",filePath:"",coverPath:""},
    {songName: "Salam-e-Ishq",filePath:"",coverPath:""},
    {songName: "Salam-e-Ishq",filePath:"",coverPath:""},
    {songName: "Salam-e-Ishq",filePath:"",coverPath:""},
    {songName: "Salam-e-Ishq",filePath:"",coverPath:""},
    {songName: "Salam-e-Ishq",filePath:"",coverPath:""},
]

// audioElement.play() 

//Handle play/pause click
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
    }
})

//Listen to Elements
document.addEventListener('timeupdate',()=>{
    console.log('timeupdate')
})
