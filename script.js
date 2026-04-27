let pending=3;
let delivered=0;

const orders=["Office A","Station B","College C"];

function loadOrders(){
    let body=document.getElementById("orderTable");
    console.log("orders");
    for(let i=0;i<orders.length;i++){
        body.innerHTML+=`
        <tr id="row${i}">
            <td>Customer #${i+1} </td>
            <td>${orders[i]} </td>
            <td> <button onclick="markdelivered(${i})">Deliverd</button</td>
        
        </tr>
        
        `
    }
}
loadOrders();
 function markdelivered(index){
    pending--;
    delivered++;
    console.log("PENDING");
    document.getElementById("pendingCount").innerText=pending;
    document.getElementById("deliveredCount").innerText=delivered;

    let row=document.getElementById("row"+index);
    row.classList.add("delivered-row");
    row.querySelector("button").disabled=true;
 }
