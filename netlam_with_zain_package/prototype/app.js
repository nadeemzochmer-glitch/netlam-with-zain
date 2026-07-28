document.getElementById('startBtn').addEventListener('click',()=>{
  document.querySelector('.splash').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
});
document.querySelectorAll('.card').forEach(c=>{
  c.addEventListener('click',()=> {
    document.getElementById('home').classList.add('hidden');
    document.getElementById('lesson').classList.remove('hidden');
  });
});
document.getElementById('explainBtn').addEventListener('click',()=>{
  alert('פתיחת לוח הסבר — Why / How / Impact');
});
document.getElementById('toPractice').addEventListener('click',()=>{
  document.getElementById('lesson').classList.add('hidden');
  document.getElementById('practice').classList.remove('hidden');
});
document.getElementById('backHome').addEventListener('click',()=>{
  document.getElementById('practice').classList.add('hidden');
  document.getElementById('home').classList.remove('hidden');
});
