document.addEventListener('DOMContentLoaded', function(){
    const form=document.getElementById('form-l');
    form.addEventListener('submit', function(e){
        e.preventDefault();
        document.getElementById('loading-l').style.display='block';

        const datos=document.getElementById('datos-l').value.split(';').map(d=>d.split(',').map(Number));
        const x_val=parseFloat(document.getElementById('x-l').value);
        let L=0, xs=[], ys=[];

        for(let i=0;i<datos.length;i++){
            let li=1;
            for(let j=0;j<datos.length;j++){ if(i!=j) li*=(x_val-datos[j][0])/(datos[i][0]-datos[j][0]); }
            L+=li*datos[i][1];
        }

        datos.forEach(p=>{ xs.push(p[0]); ys.push(p[1]); });
        document.getElementById('resultado-l').innerHTML=`<p>f(${x_val}) ≈ ${L}</p>`;

        new Chart(document.getElementById('chart-l'),{
            type:'scatter',
            data:{datasets:[
                {label:'Datos', data:xs.map((x,i)=>({x:x,y:ys[i]})), backgroundColor:'#18bc9c'},
                {label:'Interpolación', data:[{x:x_val,y:L}], backgroundColor:'#e74c3c'}
            ]},
            options:{responsive:true}
        });

        document.getElementById('loading-l').style.display='none';
    });
});
