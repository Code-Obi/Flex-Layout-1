"use strict"
var button = document.getElementsByTagName("button")[0];
button.addEventListener("click",()=>{
    console.log(document.getElementsByTagName("header")[0].hasAttribute("class"));
    document.getElementsByTagName("header")[0].classList.add("xyz");
});