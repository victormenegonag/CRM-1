fetch('dados.json').then(r=>r.json()).then(d=>{
document.getElementById('receita').textContent='R$ '+d.resumo.receita.toLocaleString('pt-BR');
document.getElementById('conv').textContent=d.resumo.conversao+'%';
document.getElementById('lojas').textContent=d.lojas.length;
const tb=document.querySelector('#tbl tbody');
d.lojas.forEach(l=>tb.innerHTML+=`<tr><td>${l.nome}</td><td>${l.sug}</td><td>${l.util}</td><td>${l.pct}%</td></tr>`);
new Chart(document.getElementById('grafico'),{type:'bar',data:{labels:d.lojas.map(x=>x.nome),datasets:[{label:'Sugestões Utilizadas',data:d.lojas.map(x=>x.util)}]}})
});