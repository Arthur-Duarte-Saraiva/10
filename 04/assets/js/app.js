const n = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

let len = n.length;
let text = "";

for (let i = 0; i < len; i ++)
{
    text += n[i] + " ";
}

document.getElementById("demo").innerHTML = text;