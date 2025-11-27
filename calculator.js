var box1=document.getElementById("num1")
var box2=document.getElementById("num2")

var result=document.getElementById("result")



function addanswer(){
    var box1value=Number(box1.value)
var box2value=Number(box2.value)

var total=box1value+box2value
      result.textContent=total
}

function subanswer(){
    var box1value=Number(box1.value)
var box2value=Number(box2.value)

var total=box1value-box2value
      result.textContent=total
}

function mulanswer(){
    var box1value=Number(box1.value)
var box2value=Number(box2.value)

var total=box1value*box2value
      result.textContent=total
}

function divanswer(){
    var box1value=Number(box1.value)
var box2value=Number(box2.value)

var total=box1value/box2value
      result.textContent=total
}

function modanswer(){
    var box1value=Number(box1.value)
var box2value=Number(box2.value)

var total=box1value%box2value
      result.textContent=total
}