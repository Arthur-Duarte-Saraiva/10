let número1 = Number(window.prompt("DIGITE UM NÚMERO"));
let número2 = Number(window.prompt("DIGITE UM NÚMERO"));

if(número1 > número2)
{
    window.document.writeln("O NÚMERO " + número1 + " É MAIOR QUE O NÚMERO " + número2)
}
else if(número2 > número1)
{
    window.document.writeln("O NÚMERO " + número2 + " É MAIOR QUE O NÚMERO " + número1)
}
else
{
    window.document.writeln("OS DOIS NÚMEROS SÃO IGUAIS")
}