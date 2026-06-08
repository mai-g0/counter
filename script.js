let count= 0;

function updateCounter(){
    document.getElementById("counter").innerHTML = count;
    if(count >0){
        document.getElementById("counter").style.color = "green";

    }
    else if(count <0){
        document.getElementById("counter").style.color = "red";
    }
    else{
        document.getElementById("counter").style.color = "black";
    }
}
function increase() {
    count++;
    document.getElementById("counter").innerHTML = count;
    updateCounter();
}
function decrease(){
    count--;
    document.getElementById("counter").innerHTML = count;
    updateCounter();
}
function reset(){
    count=0;
    document.getElementById("counter").innerHTML = count;
    updateCounter();
}