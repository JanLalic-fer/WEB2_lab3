const boja_pozadine = "#000000"; // crna boja pozadine

const br_redova = 5; // broj redova cigli
const br_stupaca = 10;// broj stupaca cigli
const broj_cigli = br_redova * br_stupaca; // ukupni broj cigli
const sirina_cigle = 60; // sirina cigle
const visina_cigle = 25; // visina cigle
const razmak_po_x = 30; // vodoravni razmak izmedju cigli
const razmak_po_y = 15; // okomiti razmak izmedju cigli
const pocetna_tocka_y = 60; // pocetna y koordinata prvog reda cigli

//konstante palice
const sirina_palice = 130; 
const visina_palice = 16;
const brzina_palice = 8; 

var lijevoPritisnuto = false; // varijabla koja prati je li tipka za lijevo pritisnuta
var desnoPritisnuto = false; // varijabla koja prati je li tipka za desno pritisnuta

//konstante lopte
const velicina_lopte = 10;
const pocetna_brzina_loptice = 4;
const faktor_ubrzanja = 1.1;
const max_brzina_loptice = 10;

//konstante igre
const interval_osvjezavanja = 1000 / 60; // 60 FPS
const boje_cigli = [
    "rgb(153, 51, 0)",    // 1. red - smeđe
    "rgb(255, 0, 0)",     // 2. red - crveno
    "rgb(255, 153, 204)", // 3. red - ružičasto
    "rgb(0, 255, 0)",     // 4. red - zeleno
    "rgb(255, 255, 153)"  // 5. red - žuto
];
var najboljiRezultat = 0; // varijabla koja cuva najbolji rezultat
var broj_bodova = 0;
var stanjeIgre = "start"; // pocetno stanje igre
var cigle = []; // niz koji ce sadrzavati sve cigle
var palica;
var lopta;
var interval;//


//dohvat canvasa i konteksta
var c = document.getElementById("myCanvas");
var ctx = c.getContext("2d");

function drawStartScreen() {
    //ctanje crne pozadine 
    ctx.fillStyle = boja_pozadine;
    ctx.fillRect(0, 0, c.width, c.height);
    //zajednicki stil za tekst
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    //crtanje naslova
    ctx.font = "bold 36px Helvetica";
    ctx.fillText("BREAKOUT", c.width / 2, c.height / 2);
    //crtanje uputa
    ctx.font = "bold italic 18px Helvetica";
    ctx.fillText("Press SPACE to begin", c.width / 2, c.height / 2 + 18+10+9);

}
//konstruktor za ciglu
function Cigla(x, y) {
    this.x = x;
    this.y = y;
    this.sirina = sirina_cigle;
    this.visina = visina_cigle;
    this.razbijena = false; // cigla je pocetno netaknuta
}
//funkcija koja generira cigle i smjesta ih u niz
function generateCigle() {
    cigle = []; // resetiranje niza cigli
    var ukupnaSirina = br_stupaca * sirina_cigle + (br_stupaca - 1) * razmak_po_x;
    var pocetna_tocka_x = (c.width - ukupnaSirina) / 2; // centriranje cigli
    for (var i = 0; i < br_redova; i++) { // i je red, j je stupac
        for (var j = 0; j < br_stupaca; j++) {
            var x = pocetna_tocka_x + j * (sirina_cigle + razmak_po_x);
            var y = pocetna_tocka_y + i * (visina_cigle + razmak_po_y);
            cigle.push(new Cigla(x, y));
        }
    }
}
//funkcija koja crta sve cigle iz niza
function drawCigle() {
    for (var i = 0; i < cigle.length; i++) {
        var cigla = cigle[i];
        if (!cigla.razbijena) {
            ctx.fillStyle = boje_cigli[Math.floor(i / br_stupaca)]; // boja cigle
            ctx.fillRect(cigla.x, cigla.y, cigla.sirina, cigla.visina);
            draw3DRub(cigla.x, cigla.y, cigla.sirina, cigla.visina);
        }
    }
}
//konstruktor za palicu
function Palica() {
    this.sirina = sirina_palice;
    this.visina = visina_palice;
    this.x = (c.width - this.sirina) / 2; 
    this.y = c.height - this.visina - 20; 
}
//konstruktor za loptu
function Lopta(palica) {
    this.velicina = velicina_lopte;
    this.x = palica.x + palica.sirina / 2 - this.velicina / 2; 
    this.y = palica.y - this.velicina;
    this.brzinaX = (Math.random() < 0.5 ? -1 : 1) * pocetna_brzina_loptice;//-1 za lijevo, 1 za desno
    this.brzinaY = -pocetna_brzina_loptice; // pocetna brzina prema gore
}
function draw3DRub(x, y, sirina, visina) {
    ctx.lineWidth = 2;

    // svijetli rub: lijevo dolje -> lijevo gore -> desno gore
    ctx.beginPath();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
    ctx.moveTo(x + 1, y + visina);
    ctx.lineTo(x + 1, y + 1);
    ctx.lineTo(x + sirina, y + 1);
    ctx.stroke();

    // tamni rub: desno gore -> desno dolje -> lijevo dolje
    ctx.beginPath();
    ctx.strokeStyle = "rgba(0, 0, 0, 0.5)";
    ctx.moveTo(x + sirina - 1, y + 1);
    ctx.lineTo(x + sirina - 1, y + visina - 1);
    ctx.lineTo(x + 1, y + visina - 1);
    ctx.stroke();
}
//funkcija koja crta palicu
function drawPalica() {
    ctx.fillStyle = "#dddddd";
    ctx.fillRect(palica.x, palica.y, palica.sirina, palica.visina);
    draw3DRub(palica.x, palica.y, palica.sirina, palica.visina);
}
//funkcija koja crta loptu
function drawLopta() {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(lopta.x, lopta.y, lopta.velicina, lopta.velicina);
    draw3DRub(lopta.x, lopta.y, lopta.velicina, lopta.velicina);
}

function drawScore(){
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 18px Helvetica";
    ctx.textBaseline = "top";

    ctx.textAlign = "left";
    ctx.fillText("Score: " + broj_bodova, 20, 20);

    ctx.textAlign = "right";
    ctx.fillText("Best: " + najboljiRezultat, c.width - 100, 20);
} 

function movePalica() {
    if (lijevoPritisnuto) palica.x -= brzina_palice;
    if (desnoPritisnuto) palica.x += brzina_palice;
    if (palica.x < 0) palica.x = 0; // lijevi rub
    if (palica.x + palica.sirina > c.width) palica.x = c.width - palica.sirina; // desni rub
}

function sudar(lopta, objekt) {
    return lopta.x < objekt.x + objekt.sirina && lopta.x + lopta.velicina > objekt.x &&
           lopta.y < objekt.y + objekt.visina && lopta.y + lopta.velicina > objekt.y;
}
function odbijOdCanvasa() {
    if (lopta.x < 0) { // lijevi rub
        lopta.x = 0;
        lopta.brzinaX *= -1;
    }
    if (lopta.x + lopta.velicina > c.width) { // desni rub
        lopta.x = c.width - lopta.velicina;
        lopta.brzinaX *= -1;
    }
    if (lopta.y < 0) { // gornji rub
        lopta.y = 0;
        lopta.brzinaY *= -1;
    }
}
function odbijOdPalice() {
    if (sudar(lopta, palica)) {
        lopta.y = palica.y - lopta.velicina; // postavljanje lopte iznad palice
        lopta.brzinaY *= -1; // odbijanje prema gore
    }
}
function odbijOdCigli() {
    for (var i = 0; i < cigle.length; i++) {
        var cigla = cigle[i];
        if (!cigla.razbijena && sudar(lopta, cigla)) {
            var prethodniX = lopta.x - lopta.brzinaX;
            var prethodniY = lopta.y - lopta.brzinaY;
            var sudarSaStrane = prethodniX + lopta.velicina <= cigla.x ||
                                prethodniX >= cigla.x + cigla.sirina;
            var sudarSaGoreIliDole = prethodniY + lopta.velicina <= cigla.y || 
                                     prethodniY >= cigla.y + cigla.visina;
            if (sudarSaStrane && sudarSaGoreIliDole) {
                // Odbijanje lopte od cigle
                if(Math.abs(lopta.brzinaX) < max_brzina_loptice && Math.abs(lopta.brzinaX*faktor_ubrzanja) <= max_brzina_loptice){
                    lopta.brzinaX = -1*lopta.brzinaX*faktor_ubrzanja;
                }
                else{
                    lopta.brzinaX *= -1;
                }                    
                if(Math.abs(lopta.brzinaY) < max_brzina_loptice && Math.abs(lopta.brzinaY*faktor_ubrzanja) <= max_brzina_loptice){
                    lopta.brzinaY = -1*lopta.brzinaY*faktor_ubrzanja;
                }
                else{
                    lopta.brzinaY *= -1;
                }
            }
            else if (sudarSaStrane) {
                lopta.brzinaX *= -1;
            }
            else if (sudarSaGoreIliDole) {
                lopta.brzinaY *= -1;
            }
            cigla.razbijena = true;
            broj_bodova++;
            break;
        }
    }
}

function ucitajNajboljiRezultat() {
    if (localStorage.najboljiRezultat){
        najboljiRezultat = Number(localStorage.najboljiRezultat);
    } else {
        localStorage.najboljiRezultat = 0;// inicijalizacija ako ne postoji
        najboljiRezultat = 0;
    }
    
}

function azurirajNajboljiRezultat() {
    if (broj_bodova > najboljiRezultat) {
        najboljiRezultat = broj_bodova;
        localStorage.najboljiRezultat = najboljiRezultat;   
    }
}

function gameOver(poruka) {
    clearInterval(interval);
    stanjeIgre = "kraj";

    ctx.fillStyle = "#FFFF00";
    ctx.font = "bold 40px Helvetica";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(poruka, c.width / 2, c.height / 2);
}

// Ovdje se dodaje logika za ažuriranje stanja igre
function updateGame() {
    ctx.fillStyle = boja_pozadine;
    ctx.fillRect(0, 0, c.width, c.height);

    movePalica();

    lopta.x += lopta.brzinaX;
    lopta.y += lopta.brzinaY;

    odbijOdCigli();
    odbijOdPalice();
    odbijOdCanvasa();
    azurirajNajboljiRezultat();

    drawCigle();
    drawPalica();
    drawLopta();
    drawScore();

    if (lopta.y > c.height) gameOver("GAME OVER");
    if (broj_bodova === broj_cigli) gameOver("YOU WIN!");

}

//funkcija koja se poziva kada se pritisne SPACE
function startGame() {
    stanjeIgre = "igra";
    broj_bodova = 0;
    generateCigle();
    palica = new Palica();
    lopta = new Lopta(palica);

    clearInterval(interval); // zaustavljanje prethodnog intervala ako postoji
    interval = setInterval(updateGame, interval_osvjezavanja);// pokretanje intervala za ažuriranje igre
}
//event listener za pritisak tipki
document.addEventListener("keydown", function (event) {
    if (event.code === "ArrowLeft") {
        lijevoPritisnuto = true;
    }
    if (event.code === "ArrowRight") {
        desnoPritisnuto = true;
    }
    if (event.code === "Space" && stanjeIgre !== "igra") {
        event.preventDefault(); //micanje defaultnog ponasanja tipke SPACE (scrollanje)
        startGame();
    }
});

//event listener za otpustanje tipki
document.addEventListener("keyup", function (event) {
    if (event.code === "ArrowLeft") {
        lijevoPritisnuto = false;
    }
    if (event.code === "ArrowRight") {
        desnoPritisnuto = false;
    }
});

ucitajNajboljiRezultat();
drawStartScreen();
