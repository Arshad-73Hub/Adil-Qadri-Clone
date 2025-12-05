let bar=document.querySelector('.d1');
let menues=document.querySelector('.d7');
let cross=document.querySelector('.cross');
let input=document.querySelector('#q1');
let search=document.querySelector('.i1');
let kart=document.querySelector('.d3');
let search2=document.querySelector('.w1');
let search3=document.querySelector('.c4');
let search5=document.querySelector('.c2');
let magnify=document.querySelector('.d4');
let div0=document.querySelector('.div0');
let div1=document.querySelector('.div1');
let div2=document.querySelector('.div2');
let div3=document.querySelector('.div3');
let div4=document.querySelector('.div4');
let div5=document.querySelector('.div5');
let div6=document.querySelector('.div6');
let div7=document.querySelector('.div7');
let div8=document.querySelector('.div8');
let div9=document.querySelector('.div9');
let div10=document.querySelector('.div10');
let div11=document.querySelector('.div11');
let xmark=document.querySelector('.q3');
let body=document.querySelector('body');
let footer=document.querySelector('.footer');
let loginuser=document.querySelector('.d5');
let wrapper=document.querySelector('.wrapper24');
let logincross=document.querySelector('.cross4');
let shopping=document.querySelector('.wrap8');
let shoppingkart=document.querySelector('.d6');
let kartcross=document.querySelector('.wrap11');
let leftarrow=document.querySelector('.left');
let rightarrow=document.querySelector('.right');
let slideimage=document.querySelectorAll('.image12');
let slider=document.querySelector('.imageslide');
let imageindex=1;
let length=slideimage.length;




leftarrow.addEventListener('click',()=>{
    if(imageindex>1)
        {
            slider.style.transform=`translateX(-${(imageindex-2)*1280}px)`;
            imageindex--;
        }
        else{
            slider.style.transform=`translateX(-${(length-1)*1280}px)`;
            imageindex=length;
        }
})



rightarrow.addEventListener('click',()=>{
     if(imageindex<length)
        {
            slider.style.transform=`translateX(-${imageindex*1280}px)`;
            imageindex++;
        }
        else{
            slider.style.transform=`translateX(0px)`;
            imageindex=1;
        }
})

shoppingkart.addEventListener('click',()=>{
    shopping.style.visibility="visible";
    shopping.style.pointerEvents="auto";
    shopping.style.zIndex="267";
    shopping.classList.toggle("kart");
})
kartcross.addEventListener('click',()=>{
    shopping.style.visibility="hidden";
    shopping.style.pointerEvents="none";
    shopping.style.zIndex="0";
    shopping.classList.toggle("kart");
})
loginuser.addEventListener('click',()=>{
    wrapper.style.visibility="visible";
    wrapper.style.pointerEvents="auto";
    logincross.style.visibility="visible";
    logincross.style.pointerEvents="auto";
})
logincross.addEventListener('click',()=>{
    wrapper.style.visibility="hidden";
    wrapper.style.pointerEvents="none";
    logincross.style.visibility="hidden";
    logincross.style.pointerEvents="none";
})
bar.addEventListener('click',()=>{
    menues.style.visibility="visible";
    menues.style.pointerEvents="auto";
    menues.style.zIndex="255";
    bar.style.visibility="hidden";
    bar.style.pointerEvents="none";
    body.style.backgroundColor="rgba(211, 211, 211, 0.773)";
    menues.style.backgroundColor="white";
    menues.classList.toggle("dynamic");
    div0.classList.toggle("div0");
    div1.classList.toggle("div1");
    div2.classList.toggle("div2");
    div3.classList.toggle("div3");
    div4.classList.toggle("div4");
    div5.classList.toggle("div5");
    div6.classList.toggle("div6");
    div7.classList.toggle("div7");
    div8.classList.toggle("div8");
    div9.classList.toggle("div9");
    div10.classList.toggle("div10");
    div11.classList.toggle("div11");
    xmark.style.visibility="visible";
    footer.style.visibility="hidden";

})
div0.classList.toggle("div0");
div1.classList.toggle("div1");
div2.classList.toggle("div2");
div3.classList.toggle("div3");
div4.classList.toggle("div4");
div5.classList.toggle("div5");
div6.classList.toggle("div6");
div7.classList.toggle("div7");
div8.classList.toggle("div8");
div9.classList.toggle("div9");
div10.classList.toggle("div10");
div11.classList.toggle("div11");
cross.addEventListener('click',()=>{
    menues.style.visibility="hidden";
    menues.style.pointerEvents="none";
    bar.style.visibility="visible";
    bar.style.pointerEvents="auto";
    menues.classList.toggle("dynamic");
    body.style.backgroundColor="white";
    xmark.style.visibility="hidden";
    div0.classList.toggle("div0");
div1.classList.toggle("div1");
div2.classList.toggle("div2");
div3.classList.toggle("div3");
div4.classList.toggle("div4");
div5.classList.toggle("div5");
div6.classList.toggle("div6");
div7.classList.toggle("div7");
div8.classList.toggle("div8");
div9.classList.toggle("div9");
div10.classList.toggle("div10");
div11.classList.toggle("div11");
footer.style.visibility="visible";
    
})
input.addEventListener('click',()=>{
    search.focus();
})
search2.addEventListener('click',()=>{
    search2.style.visibility="hidden";
    search3.style.visibility="hidden";
    search3.style.pointerEvents="none";
    search3.classList.toggle("active");
    search5.classList.toggle("active2");
    kart.style.visibility="visible";
    kart.style.pointerEvents="auto";
    body.style.backgroundColor="white";
    footer.style.visibility="visible";
})
magnify.addEventListener('click',()=>{
    search3.style.zIndex="255";
    footer.style.visibility="hidden";
    search2.style.visibility="visible";
    kart.style.visibility="hidden";
    kart.style.pointerEvents="none";
    search3.classList.toggle("active");
    search5.classList.toggle("active2");
    search3.style.visibility="visible";
    search3.style.pointerEvents="auto";
    body.style.backgroundColor="rgba(211, 211, 211, 0.773)";
    search3.style.backgroundColor="white";
})