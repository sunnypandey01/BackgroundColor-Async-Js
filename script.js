//generate random color
const randowColor=function(){
    const hex='0123456789ABCDEF'
    let color='#';
    for(let i=0;i<6;i++){
        color+=hex[Math.floor(Math.random()*16)];
    }
    return color;
}
 let intervalId;
const startChangingColor=function(){
    intervalId=setInterval(changecolor,1000);
    function changecolor(){
        document.body.style.backgroundColor=randowColor();
    }


}
const stopChangingColor=function(){
   clearInterval(intervalId)
    
    

}
document.querySelector('#start').addEventListener('click',startChangingColor)
document.querySelector('#stop').addEventListener('click',stopChangingColor)