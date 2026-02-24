let inc=document.getElementById("inc")
let res=document.getElementById("res")
let dec=document.getElementById("dec")
let num=document.getElementById("number");
let count=0;


inc.onclick=function(){
    count++;
    num.textContent=count;
}
dec.onclick=function(){
   count--;
    num.textContent=count;
}

res.onclick=function(){
    
    count=0;
    num.textContent=count;

}