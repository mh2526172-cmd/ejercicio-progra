let nombre=document.getElementById("nombre")
let casado=document.getElementById("casado")
let divorciado=document.getElementById("divorciado")
let soltero=document.getElementById("soltero")
let button=document.getElementById("button")
let arreglo=[]

button.addEventListener("click",mostrar)

function mostrar(){
let n=nombre.value
let c=casado.value
let d=divorciado.value
let s=soltero.value

let persona={
    nombre:n,
    casado:c,
    divorciado:d,
    soltero:s
}

arreglo.push(persona)
caja1.innerHTML=caja1.innerHTML+
`<div>
<p>${persona.nombre}</p>
<p>${persona.casado}</p>
<p>${persona.divorciado}</p>
<p>${persona.soltero}</p>
 </div>`

}

