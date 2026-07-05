const productos=[
{name:"Masilla Podium",price:42},
{name:"M. Plastica Cinza",price:40.8}
];

const cont=document.getElementById("catalogo");

function render(list){
cont.innerHTML="";
list.forEach(p=>{
cont.innerHTML+=`<div class="card"><h3>${p.name}</h3><p>Bs ${p.price}</p></div>`;
});
}

render(productos);

document.getElementById("search").addEventListener("input",(e)=>{
const f=productos.filter(p=>p.name.toLowerCase().includes(e.target.value.toLowerCase()));
render(f);
});
