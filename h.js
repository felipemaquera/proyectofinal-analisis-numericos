document.addEventListener('DOMContentLoaded', function(){
    const form=document.getElementById('form-h');
    form.addEventListener('submit', function(e){
        e.preventDefault();
        document.getElementById('loading-h').style.display='block';

        const fx=document.getElementById('fx-h').value;
        let t=parseFloat(document.getElementById('t0-h').value);
        let y=parseFloat(document.getElementById('y0-h').value);
        const h=parseFloat(document.getElementById('h-h').value);
        const tf=parseFloat(document.getElementById('tf-h').value);
        const f=(t,y)=>eval(fx);

        let ts=[], ys=[], iter=0;
        let resultado='<table><tr><th>t</th><th>y</th><th>k1</th><th>k2</th></tr>';
        const LIM=1000;

        while(t<tf && iter<LIM){
            let k1 = f(t, y);
            let y_pred = y + h * k1;
            let k2 = f(t + h, y_pred);
            y = y + (h/2)*(k1 + k2);
            t = parseFloat((t+h).toFixed(5));
            iter++;

            resultado+=`<tr>
                <td>${t.toFixed(5)}</td>
                <td>${y.toFixed(5)}</td>
                <td>${k1.toFixed(5)}</td>
                <td>${k2.toFixed(5)}</td>
            </tr>`;

            ts.push(t); ys.push(y);
        }

        resultado+='</table>';
        if(iter>=LIM) resultado+='<p style="color:red;font-weight:bold;">No se completó dentro de las iteraciones necesarias.</p>';
        document.getElementById('resultado-h').innerHTML=resultado;

        new Chart(document.getElementById('chart-h'),{
            type:'line', 
            data:{labels:ts, datasets:[{label:'y(t)', data:ys, borderColor:'#18bc9c', fill:false}]},
            options:{responsive:true}
        });

        document.getElementById('loading-h').style.display='none';
    });
});
