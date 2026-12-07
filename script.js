// Version statique (déménagement vers un hébergement libre) :
// aucun envoi, aucune requête vers un service extérieur.
const $=id=>document.getElementById(id);
const form=$("form");
if(form){
 for(const el of form.querySelectorAll("input,textarea,select,button"))el.disabled=true;
 form.addEventListener("submit",e=>e.preventDefault());
 if($("etat"))$("etat").textContent="Les envois sont suspendus pendant le déménagement du site. Rien n'est enregistré.";
}
const publicList=$("liste-propositions");
if(publicList)publicList.textContent="Les propositions validées seront republiées ici après le déménagement.";
