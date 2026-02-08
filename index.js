let gueST = document.getElementById("guest")
let hoME = document.getElementById("home")
let resET = document.getElementById("reset")
console.log(gueST)
console.log(hoME)
console.log(resET)

function reset(){
    gueST.innerText=0
    away=0
    hoME.innerText=0
    count=0
    
}
 
 let away=0
 let count=0
 
  function addguest1(){
    away+=1
    gueST.innerText=away
    
  }
  
   function addguest2(){
    away+=2
    gueST.innerText=away
    
  }
  
   function addguest3(){
    away+=3
    gueST.innerText=away
    
  }
  
   
  
  function addhome1(){
    count+=1
    hoME.innerText=count
    
  }
  
  function addhome2(){
    count+=2
    hoME.innerText=count
    
  }
  
  function addhome3(){
    count+=3
    hoME.innerText=count
    
  }