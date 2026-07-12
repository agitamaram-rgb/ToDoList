let list=[];

function tampil(){

let isi="";

for(let i=0;i<list.length;i++){

isi+=`
<tr>

<td>${i+1}</td>

<td>${list[i]}</td>

<td>

<button onclick="edit(${i})">Edit</button>

<button onclick="hapus(${i})">Hapus</button>

</td>

</tr>

`;

}

document.getElementById("data").innerHTML=isi;

}

function tambah(){

let tugas=document.getElementById("tugas").value;

if(tugas==""){

alert("Isi tugas dulu");

return;

}

list.push(tugas);

document.getElementById("tugas").value="";

tampil();

}

function hapus(i){

list.splice(i,1);

tampil();

}

function edit(i){

let baru=prompt("Edit tugas",list[i]);

if(baru!=null){

list[i]=baru;

tampil();

}

}

function cariData(){

let cari=document.getElementById("cari").value.toLowerCase();

let isi="";

for(let i=0;i<list.length;i++){

if(list[i].toLowerCase().includes(cari)){

isi+=`

<tr>

<td>${i+1}</td>

<td>${list[i]}</td>

<td>

<button onclick="edit(${i})">Edit</button>

<button onclick="hapus(${i})">Hapus</button>

</td>

</tr>

`;

}

}

document.getElementById("data").innerHTML=isi;

}