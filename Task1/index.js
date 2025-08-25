const sidebar= document.getElementById('sidebar');
const btn =document.getElementById('btn');

btn.addEventListener('click',()=>{
    sidebar.classList.toggle('closed');
   btn.textContent = sidebar.classList.contains('closed') ? "Show menu" : "Hide menu";

});