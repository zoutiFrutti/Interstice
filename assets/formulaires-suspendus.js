// Formulaires suspendus pendant le déménagement vers un hébergement libre.
// Ce script n'envoie rien et ne contacte aucun service extérieur.
// Licence : AGPL-3.0-or-later.
(function(){
  var msg="Les envois sont suspendus pendant le déménagement du site vers un hébergement libre. Rien n'est enregistré depuis cette page.";
  var forms=document.querySelectorAll("form");
  for(var i=0;i<forms.length;i++){
    var f=forms[i];
    if(f.id==="wiki-search")continue; // recherche Wikipédia : lecture seule, pas un envoi
    var els=f.querySelectorAll("input,textarea,select,button");
    for(var j=0;j<els.length;j++)els[j].disabled=true;
    f.addEventListener("submit",function(e){e.preventDefault();});
    var p=document.createElement("p");
    p.className="formulaire-suspendu";p.setAttribute("role","status");p.textContent=msg;
    f.parentNode.insertBefore(p,f);
  }
})();
