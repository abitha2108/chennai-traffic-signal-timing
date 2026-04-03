let chart;

function calculate(){

fetch('/calculate',{
method:'POST',
headers:{'Content-Type':'application/json'},
body:JSON.stringify({
north:document.getElementById('north').value,
south:document.getElementById('south').value,
east:document.getElementById('east').value,
west:document.getElementById('west').value,
ambulance:document.getElementById('ambulance').checked
})
})
.then(res=>res.json())
.then(data=>{

document.getElementById('n').innerText=data.north+" sec"
document.getElementById('s').innerText=data.south+" sec"
document.getElementById('e').innerText=data.east+" sec"
document.getElementById('w').innerText=data.west+" sec"

document.getElementById('sn').innerText=data.north
document.getElementById('ss').innerText=data.south
document.getElementById('se').innerText=data.east
document.getElementById('sw').innerText=data.west

drawChart(data)

})

}

function drawChart(data){

const ctx=document.getElementById('chart')

if(chart) chart.destroy()

chart=new Chart(ctx,{
type:'pie',
data:{
labels:['North','South','East','West'],
datasets:[{
data:[data.north,data.south,data.east,data.west]
}]
}
})

}