function openingSoon() {
    const openDate = new Date("December 27, 2025 10:15");
    const now = new Date();
    const diff = openDate - now;
    
    const msInSecond = 1000;
    const msInMinute = 60 * 1000;
    const msInHour = 60 * 60 * 1000; 
    const msInDay = 24 * 60 * 60 * 1000; 
    
    const displayDay = Math.floor(diff / msInDay);
    document.querySelector(".days").textContent = displayDay;

    const displayHour = Math.floor((diff%msInDay) / msInHour);
    document.querySelector(".hours").textContent = displayHour;

    const displayMinute = Math.floor((diff%msInHour) / msInMinute);
    document.querySelector(".minutes").textContent = displayMinute;

    const displaySecond = Math.floor((diff%msInMinute) / msInSecond);
    document.querySelector(".seconds").textContent = displaySecond;

if (diff<=0) {
    document.querySelector(".days").textContent =0;
    document.querySelector(".hours").textContent =0;
    document.querySelector(".minutes").textContent =0;
    document.querySelector(".seconds").textContent =0;
    
    clearInterval(timerID);
    shopOpenSoon();
 }
}

let timerID = setInterval(openingSoon, 1000);

function shopOpenSoon() {
    const heading = document.querySelector("h1");
    heading.textContent = "OPEN NOW!!!";
    heading.classList.add("openStyle")
}
const button = document.querySelector("#myButton");
const audio = document.querySelector("#myAudio");

button.addEventListener("click", function() {
    if (audio.paused) {
        audio.play();
        button.classList.toggle("pause");
    }
    else {
        audio.pause();
        button.classList.toggle("pause");
    }
})
const items = document.querySelectorAll('.item');

items.forEach(item => {
    item.addEventListener('mouseover', () => {
        removeFocus();
        item.classList.add('selected');
        console.log(items)
    })

    removeFocus = () => {
        items.forEach(item => {
            item.classList.remove('selected')
        })
    }
})

window.onbeforeunload = () => {
  for(const form of document.getElementsByTagName('form')) {
    form.reset();
  }
}