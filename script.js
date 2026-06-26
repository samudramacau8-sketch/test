const container=document.getElementById("particles");

for(let i=0;i<100;i++){

const p=document.createElement("span");

p.style.position="absolute";

p.style.width="3px";

p.style.height="3px";

p.style.background="red";

p.style.borderRadius="50%";

p.style.left=Math.random()*100+"%";

p.style.top=Math.random()*100+"%";

p.style.opacity=Math.random();

p.style.animation=`move ${5+Math.random()*10}s linear infinite`;

container.appendChild(p);

}

const style=document.createElement("style");

style.innerHTML=`

@keyframes move{

0%{

transform:translateY(0);

opacity:1;

}

100%{

transform:translateY(-100vh);

opacity:0;

}

}

`;

document.head.appendChild(style);