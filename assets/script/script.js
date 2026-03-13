let input = document.querySelector("#input")
let btn = document.querySelector("#btn")
let selector = document.querySelector("#selector")
let conversion = document.querySelector("#conversion")
let grafica = document.querySelector("#grafica")
const apiURL = "https://mindicador.cl/api/" 
let data

async function getuser() {
    try {
        const res = await fetch("https://mindicador.cl/api/")
        data = await res.json()
    } catch (error) {
        console.log("error de conexion")
    }
}




function calculo() { 
        let calcular = input.value / data[selector.value].valor
        return calcular
}

btn.addEventListener("click", async () => {

   let resultado = calculo()

   async function cargarGrafica() {

        const res = await fetch(`https://mindicador.cl/api/${selector.value}`)
        dataGrafica = await res.json()

        let fechas = dataGrafica.serie.slice(0,10).map(e => e.fecha)
        let valores = dataGrafica.serie.slice(0,10).map(e => e.valor)

        const graficado = {
            type: 'line',
            data: {
                labels: fechas,
                datasets: [{
                    label: "Valor moneda",
                    data: valores
                }]
            }
        }

        new Chart(grafica, graficado)
   }

   cargarGrafica()

   conversion.innerHTML = resultado

})

getuser();