const menuButton=document.getElementById("menu-btn");
const menu=document.getElementById("menu");
menuButton.addEventListener("click",function(){
  menu.classList.toggle("open");
});
const form=document.getElementById("reservation-form");
const formStatus=document.getElementById("form-status");

function showMessage(text,type) {
  formStatus.className=type;
  formStatus.textContent=text;
}

form.addEventListener("submit",function(event){
  event.preventDefault();
  const userName=document.getElementById("user-name").value.trim();
  const date=document.getElementById("date").value;
  const people=Number(document.getElementById("people").value);
  const today=new Date().toISOString().slice(0, 10);
  if (userName=="") {
    showMessage("Écris ton nom.","error");
  } else if (date==""){
    showMessage("Choisis une date.","error");
  } else if (date<today) {
    showMessage("La date doit être aujourd’hui ou plus tard.","error");
  } else if (people<1||people>20) {
    showMessage("Le nombre de personnes doit être entre 1 et 20.","error");
  } else {
    showMessage("Merci "+userName+",table réservée pour "+people+"personne(s) le "+date+".","success");
    form.reset();
  }
});