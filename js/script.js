const botao = document.querySelector('.btn-pedido');
// botão.addEventListener('click', () =>{
//     alert("pedido iniciado!")
// });
function iniciarPedido(){
    alert("pedido iniciado!")
}
botao.addEventListener('click', iniciarPedido);


const sidebar = document.getElementById("sidebar");
const content = document.getElementById("content");
const btnsidebar = document.getElementById("btnsidebar");
const overlay = document.getElementById("overlay");
btnsidebar.addEventListener("click", () => {

    sidebar.classList.toggle("hide");
    overlay.classList.toggle("show");

});