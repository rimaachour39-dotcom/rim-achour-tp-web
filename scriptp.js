const topButton= document.getElementById("top-btn");
window.addEventListener("scroll", function () {
  if (window.scrollY>300){
    topButton.classList.add("visible");
  } else {
    topButton.classList.remove("visible");
  }
});
topButton.addEventListener("click",function(){
  window.scrollTo({top: 0, behavior: "smooth" });
});
const themeButton=document.getElementById("btn");
themeButton.addEventListener("click",function(){
  document.body.classList.toggle("dark");
});
const form=document.getElementById("contact-form");
const formStatus=document.getElementById("form-status");
function showMessage(text, type) {
  formStatus.className=type;
  formStatus.textContent=text;
}
form.addEventListener("submit",function(event){
  event.preventDefault();

  const userName=document.getElementById("user-name").value.trim();
  const userEmail=document.getElementById("user-email").value.trim();
  const userMessage=document.getElementById("user-message").value.trim();

  if (userName=="" || userEmail=="" || userMessage==""){
    showMessage("Remplis tous les champs.", "error");
  } else if (!userEmail.includes("@") || !userEmail.includes(".")){
    showMessage("L’adresse email n’est pas valide.","error");
  } else {
    showMessage("Merci "+userName+",ton message est bien envoyé.","success");
    form.reset();
  }
});