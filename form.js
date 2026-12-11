let nameInput=document.querySelector("#name");
let emailInput=document.querySelector("#email");
let passwordInput=document.querySelector("#password");
let ageInput=document.querySelector("#age");


let button=document.querySelector("#button");
let result=document.querySelector("#result");
let store=[];
button.addEventListener("click", function(){
    let entry=nameInput.value + ", " + emailInput.value + ", " + passwordInput.value + ", " + ageInput.value;
    store.push(entry);
    result.innerText=store.join("<br>");
    console.log(store);
    nameInput.value="";
     emailInput.value="";
      passwordInput.value="";
       ageInput.value="";

});