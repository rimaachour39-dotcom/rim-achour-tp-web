const converterForm=document.getElementById("converter");
const categorySelect=document.getElementById("category");
const valueInput=document.getElementById("value");
const fromSelect=document.getElementById("from");
const toSelect=document.getElementById("to");
const swapButton=document.getElementById("swap");
const errorMessage=document.getElementById("error");
const resultText=document.getElementById("result");
const units={
  length:{"Mètre":1,"Kilomètre":1000,"Centimètre":0.01,"Mile":1609.344},
  mass:{"Kilogramme":1,"Gramme":0.001,"Tonne":1000,"Livre":0.45359237},
  temperature: {"Celsius":0,"Fahrenheit":0,"Kelvin":0}
};

function fillUnits(){
  const names=Object.keys(units[categorySelect.value]);
  fromSelect.innerHTML="";
  toSelect.innerHTML="";

  for (let i=0;i<names.length;i++) {
    fromSelect.innerHTML+="<option>"+names[i]+"</option>";
    toSelect.innerHTML+="<option>"+names[i]+"</option>";
  }
  toSelect.value=names[1];
}

function toCelsius(value, unit) {
  if (unit=="Fahrenheit") 
    return (value - 32)*5/9;
  if (unit=="Kelvin") 
    return value-273.15;
  return value;
}

function fromCelsius(value, unit){
  if (unit=="Fahrenheit") 
    return value*9/5+32;
  if (unit=="Kelvin") 
    return value+273.15;
  return value;
}

function convert() {
  const text=valueInput.value.trim().replace(",", ".");
  if (text==""||isNaN(Number(text))) {
    errorMessage.textContent="Entre un nombre valide.";
    resultText.textContent="";
    return;
  }
  errorMessage.textContent="";
  const value=Number(text);
  const category=categorySelect.value;
  let result;
  if (category=="temperature") {
    result=fromCelsius(toCelsius(value,fromSelect.value),toSelect.value);
  } else {
    result=value*units[category][fromSelect.value]/units[category][toSelect.value];
  }
  resultText.textContent=Math.round(result*10000)/10000+" "+toSelect.value;
}

categorySelect.addEventListener("change",function(){
  fillUnits();
  convert();
});
valueInput.addEventListener("input",convert);
fromSelect.addEventListener("change",convert);
toSelect.addEventListener("change",convert);

swapButton.addEventListener("click",function(){
  const temp=fromSelect.value;
  fromSelect.value=toSelect.value;
  toSelect.value=temp;
  convert();
});
converterForm.addEventListener("submit",function (event) {
  event.preventDefault();
});
fillUnits();
convert();