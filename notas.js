document.addEventListener('DOMContentLoaded',function(){
    const guardadas = localStorage.getItem('notas');
    if(guardadas){
        notas = JSON.parse(guardadas);
        console.log(`se cargaron ${notas.length} notas`);
        renderizarNotas();
    }else{
        console.log("no hay notas")
        notas = [];
    }
})


let notas = [];

function agregarNota(){
    const textArea = document.getElementById('nota');

    if (textArea.value === "") {
        alert("No se puede vacio")
        return
    };

    notas.push(textArea.value);
    textArea.value="";

    renderizarNotas();

    
}

function renderizarNotas(){
    const lista = document.getElementById('listaNotas');
    lista.innerHTML="";

    notas.forEach((nota,index) =>{
        const li = document.createElement('li');
        li.innerHTML = `
        <strong>Nota ${index +1}:<strong>  ${nota}
        <button onclick="eliminarNota(${index})" style="margin-left:10px;">Eliminar</button>
        `;
        lista.append(li);
        console.log("nota creada")
    });

}

function eliminarNota(index){
    console.log("se elimino la nota: " + index)
    notas.splice(index,1);
    renderizarNotas();

}

function guardarNotas(){
    localStorage.setItem('notas', JSON.stringify(notas));
    console.log('Guardadas:', notas.length, 'notas')

}