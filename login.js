let login=document.getElementById('l');
let img=document.getElementById('i');
let btn=document.getElementById('o');
let user=document.getElementById('u');
let h=document.getElementById('h');
login.addEventListener('click',(event)=>{
        img.src="OIP1.jpg"
        window.alert("Recheck your Details?")
})
btn.addEventListener('click',(event)=>{
    img.src="OIP.jpg"
})
login.addEventListener('mouseover',(event)=>{
    login.style.color="red";
    login.style.backgroundColor="green";
})
login.addEventListener('mouseout',(event)=>{
    login.style.color="black";
    login.style.backgroundColor="white";
})
btn.addEventListener('mouseover',(event)=>{
    btn.style.color="green";
    btn.style.backgroundColor="red";
})
btn.addEventListener('mouseout',(event)=>{
    btn.style.color="black";
    btn.style.backgroundColor="white";
})
let b=document.getElementsByTagName("body");
document.addEventListener('key',(event)=>{
    console.log(event.key)
})