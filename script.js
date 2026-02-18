document.getElementById("add").onclick = function() {

  let num1 = Number(document.getElementById("num1").value);
  let num2 = Number(document.getElementById("num2").value);
   let result = num1 + num2;
document.getElementById("result").textContent = result;
if (result <=0){
document.getElementById("bdy").style.backgroundColor="blue"
}else{
  document.getElementById("bdy").style.backgroundColor="green"
}
let resultElement = document.getElementById("result");
resultElement.textContent = "Result: " + result;
  if(result>0){
    resultElement.style.color="white";
  }else if (result<0){
    resultElement.style.color="yellow";
  }else{
    resultElement.style.color="pink";
  }
};

document.getElementById("subtract").onclick = function() {

  let num1 = Number(document.getElementById("num1").value);
  let num2 = Number(document.getElementById("num2").value);
   let result = num1 - num2;
document.getElementById("result").textContent = result;
let resultElement = document.getElementById("result");
resultElement.textContent = "Result: " + result;
  if(result>0){
    resultElement.style.color="white";
  }else if (result<0){
    resultElement.style.color="yellow";
  }else{
    resultElement.style.color="pink";
  }
};
document.getElementById("multiply").onclick = function() {

  let num1 = Number(document.getElementById("num1").value);
  let num2 = Number(document.getElementById("num2").value);
   let result = num1 * num2;
document.getElementById("result").textContent = result;
let resultElement = document.getElementById("result");
resultElement.textContent = "Result: " + result;
  if(result>0){
    resultElement.style.color="white";
  }else if (result<0){
    resultElement.style.color="yellow";
  }else{
    resultElement.style.color="pink";
  }
};
document.getElementById("divide").onclick = function() {

  let num1 = Number(document.getElementById("num1").value);
  let num2 = Number(document.getElementById("num2").value);
   let result = num1 / num2;
document.getElementById("result").textContent = result;
document.getElementById("bdy").background.style.color
let resultElement = document.getElementById("result");
resultElement.textContent = "Result: " + result;
  if(result>0){
    resultElement.style.color="white";
  }else if (result<0){
    resultElement.style.color="yellow";
  }else{
    resultElement.style.color="pink";
  }
};
document.getElementById("clear").onclick = function() {

  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("result").textContent = "";
  document.getElementById("bdy").style.backgroundColor = "white";

};

