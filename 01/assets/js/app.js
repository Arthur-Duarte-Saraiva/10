let númro = Number(window.prompt("DIGITE UM NÚMERO"));

if(númro > 0)
{
    window.document.writeln("O NÚMERO: " + númro + " " + "É POSITIVO")
}
else if(númro < 0)
{
    window.document.writeln("O NÚMERO: " + númro + " " + " É NEGATIVO")
}
else
{
    window.document.writeln("O NÚMERO: " + númro + " " + " É ZERO")
}