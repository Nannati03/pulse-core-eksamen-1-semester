"use strict";


/////////STUDIERABAT SEKTION/////////////////////////

// Finder knappen og dialogboksen i HTML//
const studierabatKnap = document.getElementById("studierabat-knap");
const studierabatMenu = document.getElementById("studierabat-menu");
const lukStudierabat = document.getElementById("luk-studierabat");

// Åbner boksen ved klik på studierabat-knappen//
studierabatKnap.addEventListener("click", () => {
    studierabatMenu.showModal();
});

// Luk boksen ved klik på krydset//
lukStudierabat.addEventListener("click", () => {
    studierabatMenu.close();
});



////////// ================= Vendbare funktionskort =================//////////////////
// Finder de fire kort//
const funktionsKort = document.querySelectorAll(".funktion-kort");

// Tilføjer en klikfunktion til hvert kort//
funktionsKort.forEach((kort)=>{
    kort.addEventListener("click", ()=>{
        kort.classList.toggle("vendt");
    });
});


////////// ================= Trustpilot =================//////////////////

const anmeldelser = [{
    antalStjerner: 5,
    overskrift: "God kvalitet",
    beskrivelse: "Produktet var god kvalitet og jeg vil helt sikkert anbefale",
    navn:"Jannik",
    tidForAnmeldelse: "For 20 timer siden",
}, 
{
    antalStjerner: 4,
    overskrift: "Alt som lovet",
    beskrivelse: "Uret har mange gode og brugbare funktioner",
    navn:"Michael",
    tidForAnmeldelse: "For 1 dag siden",  
}, 
{
    antalStjerner: 4,
    overskrift: "Fedt design!!",
    beskrivelse: "Den grå farve på uret er vildt flot",
    navn:"Simon",
    tidForAnmeldelse: "For 1 dag siden",  
},
{
    antalStjerner: 5,
    overskrift: "Kan 100% anbefales",
    beskrivelse: "Den måler meget præcist, og hjælper mig med træning. ",
    navn:"Jeppe",
    tidForAnmeldelse: "For 3 dage siden",  
},
{
    antalStjerner: 3,
    overskrift: "Helt ok",
    beskrivelse: "Kan det den skal. Jeg bruger den hver dag",
    navn:"Tommy",
    tidForAnmeldelse: "For 4 dage siden",  
}]

const anmeldelseRaekke = document.querySelector(".anmeldelse-række")

const anmeldelseTemplate = document.querySelector(".anmeldelse-template");

anmeldelser.forEach((anmeldelse) => {
    const kort = anmeldelseTemplate.content.cloneNode(true);

    kort.querySelector(".anmeldelse-overskrift").textContent = anmeldelse.overskrift;
    kort.querySelector(".beskrivelse-trustpilot").textContent = anmeldelse.beskrivelse;
    kort.querySelector(".anmeldelse-afsender").textContent = anmeldelse.navn;
    kort.querySelector(".tid-for-anmeldelse").textContent = anmeldelse.tidForAnmeldelse;

    anmeldelseRaekke.appendChild(kort)
})


////////// ================= FAQ =================//////////////////

const faqKnapper = document.querySelectorAll(".faq-punkt button");
faqKnapper.forEach(function(faqKnap){
    const faqSvar = faqKnap.nextElementSibling; 
    faqKnap.addEventListener("click", function() {
    faqSvar.hidden = !faqSvar.hidden;});
});