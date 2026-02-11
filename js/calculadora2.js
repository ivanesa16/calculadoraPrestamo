document.addEventListener("DOMContentLoaded", function () {
    let monto = document.querySelector('#monto');
    let tasa = document.querySelector('#tasa');
    let meses = document.querySelector('#meses');
    let resultado = document.querySelector('#resultado');
    let form = document.querySelector('#formPrestamo');

    const formatoRD = new Intl.NumberFormat("es-DO", {
        style: "currency",
        currency: "DOP"
    });
    form.addEventListener("submit", function(e){
        e.preventDefault();

        let m = parseFloat(monto.value.replace(/,/g,""));
        let tasaAnual = parseFloat(tasa.value);
        let n = parseFloat(meses.value);

        if (isNaN(m) || isNaN(tasaAnual) || isNaN(n) || m <= 0 || tasaAnual <= 0 || n <= 0) {
            resultado.innerHTML = `
                <div class="alert alert-danger">
                    Por favor ingresa valores válidos
                </div>
            `;
            return;
        }
        let tasaMensual = tasaAnual / 12 / 100;
        let cuota = m * tasaMensual / (1 - Math.pow(1 + tasaMensual, -n));
        let interesTotal = (cuota * n) - m;

        resultado.innerHTML = `
            <div class="alert alert-primary">
                <strong>Cuota mensual estimada:</strong> ${formatoRD.format(cuota)} <br>
                <strong>Total de interes pagado:</strong> ${formatoRD.format(interesTotal)}
            </div>
        `;
    });

});
