var l1=document.getElementById("l1");

l1.addEventListener("click", function(){
    if (l1.style.color=="black"){
        l1.style.color="red";
    }
    else{
    l1.style.color="black";
    }
})

var l2=document.getElementById("l2");
l2.addEventListener("click",function(){
    if (l2.style.color=="black"){
        l2.style.color="red";
    }
    else{
    l2.style.color="black";
    }
})

var l3=document.getElementById("l3");
l3.addEventListener("click",function(){
    if (l3.style.color=="black"){
        l3.style.color="red";
    }
    else{
    l3.style.color="black";
    }
})

var fp=document.getElementById("finalPrice");

var contr=document.getElementById("q1");
var prix1=document.getElementById("p1");
var prix2=document.getElementById("p2");
var prix3=document.getElementById("p3");

var plus=document.getElementById("pluse");

plus.addEventListener("click",function(){
    contr.value ++ ;    
   prix1.innerText=1379.00*contr.value;
   fp.value=parseFloat(prix1.innerText) +parseFloat(prix2.innerText) +parseFloat(prix3.innerText);
})

var moins=document.getElementById("moins");
moins.addEventListener("click",function(){
    if(contr.value>1){
        contr.value --
        prix1.innerText=1379.00*contr.value;
   fp.value=parseFloat(prix1.innerText) +parseFloat(prix2.innerText) +parseFloat(prix3.innerText);
    }
    
})



var cntur=document.getElementById("q2");

var pluus=document.getElementById("pluus");
pluus.addEventListener("click",function(){
    cntur.value ++
    prix2.innerText=176.00*cntur.value;
   fp.value=parseFloat(prix1.innerText) +parseFloat(prix2.innerText) +parseFloat(prix3.innerText);
})

var moinns=document.getElementById("moinns");
moinns.addEventListener("click",function(){
    if(cntur.value>1){
        cntur.value --
        prix2.innerText=176.00*cntur.value;
   fp.value=parseFloat(prix1.innerText) +parseFloat(prix2.innerText) +parseFloat(prix3.innerText);
    }
    
})


var cntr=document.getElementById("q3");

var plu=document.getElementById("plu");
plu.addEventListener("click",function(){
    cntr.value ++
    prix3.innerText=249.00*cntr.value;
   fp.value=parseFloat(prix1.innerText) +parseFloat(prix2.innerText) +parseFloat(prix3.innerText);
})

var mo=document.getElementById("mo");
mo.addEventListener("click",function(){
    if(cntr.value>1){
        cntr.value --
        prix3.innerText=249.00*cntr.value;
   fp.value=parseFloat(prix1.innerText) +parseFloat(prix2.innerText) +parseFloat(prix3.innerText);
    }
    
})

var d1 = document.getElementById("d1");
var b1 = document.getElementById("b1");

d1.addEventListener("click", function () {
    b1.remove();           
    prix1.innerText = 0;         
    fp.value =
        parseFloat(prix1.innerText) + parseFloat(prix2.innerText) +parseFloat(prix3.innerText);
});

var d2 = document.getElementById("d2");
var b2 = document.getElementById("b2");

d2.addEventListener("click", function () {
    b2.remove();
    prix2.innerText = 0;
    fp.value =
        parseFloat(prix1.innerText) +parseFloat(prix2.innerText) +parseFloat(prix3.innerText);
});


var d3 = document.getElementById("d3");
var b3 = document.getElementById("b3");

d3.addEventListener("click", function () {
    b3.remove();
    prix3.innerText = 0;
    fp.value =
        parseFloat(prix1.innerText) +
        parseFloat(prix2.innerText) +
        parseFloat(prix3.innerText);
});
