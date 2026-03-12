let numro = window.prompt("DIGITE UM NÚMERO");

let i = 1

for(let i = 1; i <= Number(10); i++)
{
    window.document.writeln(`${numro} x ${i} = ` + Number(numro) * i + "<br/>");
}