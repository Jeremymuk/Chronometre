//les variables necessaires 
var sp;

var btn_start;
var btn_stop;
var t;
var ms;
var s;
var mn;
var h;

//fonction pour initialiser les variables 
window.onload = function() {
    sp = document.getElementsByTagName('span');
    btn_start = document.getElementById('Démarrer');
    btn_stop = document.getElementById('Arrêter');
    t;
    ms = 0, s = 0, mn = 0, h = 0;

}

// mettre en place le compteur
function update_Chrono() {
  ms+=1;
  if (ms == 10) {
    ms = 1;
    s+=1;
    if (s == 60) {
      s = 0;
      mn+=1;
      if (mn === 60) {
        mn += 0;
        h+=1;
      }
    }
  }
// insertion des valeurs dans le spans
// [0] permet de selectionner le premier span 
//[1]  le deuxieme span et ainsi de suite
sp[0].innerHTML = h + " h "; 
sp[1].innerHTML = mn + " min "; 
sp[2].innerHTML = s + " s "; 
sp[3].innerHTML = ms + " ms "; 
}

// mettre en place la fonction du boutton start
function start_Chrono() {
    // cette ligne permet de lancer la fonction update_Chrono toutes les 100 millisecondes
    t = setInterval(update_Chrono, 100);
    btn_start.disabled = true;
}

// stop le compteur
function stop() {
    clearInterval(t);
    btn_start.disabled = false;
}

//Initialiser le compteur
function reset() {
    clearInterval(t);
    ms = 0, s = 0, mn = 0, h = 0;
    sp[0].innerHTML = h + " h "; 
    sp[1].innerHTML = mn + " min "; 
    sp[2].innerHTML = s + " s "; 
    sp[3].innerHTML = ms + " ms "; 
    btn_start.disabled = false;
}