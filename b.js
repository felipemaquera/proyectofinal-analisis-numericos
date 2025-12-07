document.addEventListener('DOMContentLoaded', function(){
    const form = document.getElementById('form-b');
    form.addEventListener('submit', function(e){
        e.preventDefault();
        document.getElementById('loading-b').style.display='block';

        const fx = document.getElementById('fx-b').value;
        let a=parseFloat(document.getElementById('a-b').value);
        let b=parseFloat(document.getElementById('b-b').value);
        let tol=parseFloat(document.getElementById('tol-b').value);
        const f = x=>eval(fx);

        let m, iter=0, xs=[], ys=[], resultado='<table><tr><th>Iter</th><th>a</th><th>b</th><th>m</th><th>f(m)</th></tr>';
        const LIM=1000; let encontrado=false;

        while((b-a)/2>tol && iter<LIM){
            m=(a+b)/2; iter++;
            resultado+=`<tr><td>${iter}</td><td>${a.toFixed(6)}</td><td>${b.toFixed(6)}</td><td>${m.toFixed(6)}</td><td>${f(m).toExponential(3)}</td></tr>`;
            xs.push(iter); ys.push(m);
            if(Math.abs(f(m))<tol){encontrado=true; break;}
            if(f(a)*f(m)<0) b=m; else a=m;
        }

        resultado+='</table>';
        if(!encontrado) resultado+='<p style="color:red;font-weight:bold;">No se encontró solución.</p>';
        document.getElementById('resultado-b').innerHTML=resultado;

        new Chart(document.getElementById('chart-b'),{
            type:'line', data:{labels:xs, datasets:[{label:'Raíz aprox.', data:ys, borderColor:'#18bc9c', fill:false}]},
            options:{responsive:true}
        });

        document.getElementById('loading-b').style.display='none';
    });
});
