const boja_pozadine = "#000000";

var moj_canvas = document.getElementById("myCanvas");
var moj_kontekst = moj_canvas.getContext("2d");

moj_kontekst.fillStyle = boja_pozadine;
moj_kontekst.fillRect(0, 0, moj_canvas.width, moj_canvas.height);

