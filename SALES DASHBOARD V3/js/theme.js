const themeButton=document.getElementById("themeToggle");

function applyTheme(mode){

document.body.classList.toggle(

"dark",

mode==="dark"

);

themeButton.innerHTML=

mode==="dark"

?

"☀ Light Mode"

:

"🌙 Dark Mode";

localStorage.setItem(

"dashboard-theme",

mode

);

updateChartTheme(mode);

}

themeButton.onclick=function(){

const dark=document.body.classList.contains("dark");

applyTheme(

dark?"light":"dark"

);

};

const saved=

localStorage.getItem(

"dashboard-theme"

)||"light";

applyTheme(saved);