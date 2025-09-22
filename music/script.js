var arr = [ 
    {name:"I like me better" ,url:"./songs/Lana.mp3",image:"./images/song1.jpeg"},
    {name:"Young and Beatiful" ,url:"./songs/Lana.mp3",image:"./images/song2.jpeg"},
    {name:"Hanging by a moment" ,url:"./songs/Lana.mp3",image:"./images/song3.jpg"},
    {name:"Say you won't let go" ,url:"./songs/Lana.mp3",image:"./images/song4.jpg"}

]
 

var allsongs = document.querySelector("#all-songs")
var poster = document.querySelector("#left")
var play = document.querySelector("#play")
var backward = document.querySelector("#backward")
var forward = document.querySelector("#forward")

var audio = new Audio()
var selectedSong = 0;

function showSongs(){
    var clutter = "";
    arr.forEach(function(obj,index){
       clutter +=`<div class="song-card" id="${index}">
                <div class="part1">
                    <img  src="${obj.image}" alt="">
                    <h2>${obj.name}</h2>
                </div>
                <h6>${obj.url}</h6>
            </div>`   
    })
    audio.src=arr[selectedSong].url

    allsongs.innerHTML = clutter;

    poster.style.backgroundImage = `url(${arr[selectedSong].image})`
}

showSongs();


//this dataofonwhichweclick give details on which we click on console so that we search target which gives particular div me clicked on
allsongs.addEventListener("click",function(dataofonwhichweclick){
  //  console.log(arr[dataofonwhichweclick.target.id]) it will give id
  selectedSong = dataofonwhichweclick.target.id
  play.innerHTML=`<i class="ri-pause-mini-fill"></i>`
  flag=1
  showSongs()
    audio.play()
})

var flag= 0;

play.addEventListener("click",function(){
   if(flag == 0){
    play.innerHTML=`<i class="ri-pause-mini-fill"></i>`
    showSongs()
    audio.play()
    flag=1;
   }else{
    play.innerHTML=`<i class="ri-play-mini-fill"></i>`
    audio.pause()
    flag=0;
   }
})

forward.addEventListener("click",function(){
    if(selectedSong < arr.length-1){
        selectedSong++
        showSongs()
        audio.play()
        play.innerHTML=`<i class="ri-pause-mini-fill"></i>`
        backward.style.opacity=1
        forward.style.opacity=1


    }else{
        forward.style.opacity=0.3
        audio.pause()
        play.innerHTML=`<i class="ri-play-mini-fill"></i>`

    }
})

backward.addEventListener("click",function(){
    if(selectedSong > 0){
        selectedSong--
        showSongs()
        audio.play()
        play.innerHTML=`<i class="ri-pause-mini-fill"></i>`
        forward.style.opacity=1
        backward.style.opacity=1

    }else{
        backward.style.opacity=0.3
        audio.pause()
        play.innerHTML=`<i class="ri-play-mini-fill"></i>`

    }
})