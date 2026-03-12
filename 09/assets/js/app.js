let rstd = 0

let númro = Number(window.prompt("DIGITE UM NÚMERO"));

while (númro !== 0) 
{
    rstd = rstd + númro;
    númro = Number(window.prompt("DIGITE UM NÚMERO, CASO QUEIRA PARA DIGITE 0"))    
}

window.document.writeln(`O RESULTADO É ${rstd}`)