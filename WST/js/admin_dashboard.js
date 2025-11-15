// Search filter
document.getElementById('search').addEventListener('keyup', function() {
    let filter = this.value.toUpperCase();
    let rows = document.getElementById('reservationTable').rows;
    for(let i=0; i<rows.length; i++){
        let cells = rows[i].cells;
        let match = false;
        for(let j=1; j<=4; j++){ // check Name, Purpose, Status
            if(cells[j].innerText.toUpperCase().indexOf(filter) > -1){
                match = true; break;
            }
        }
        rows[i].style.display = match ? '' : 'none';
    }
});

// Color code logic placeholder
function colorCodeRow(row, status) {
    if(status === 'overlap') row.className = 'red';
    else if(status === 'nearing') row.className = 'yellow';
}
