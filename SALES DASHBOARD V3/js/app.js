function calculateDashboard(){

        if(salesData.length===0){

        document.getElementById("salesTable").innerHTML =

        `<tr>

        <td colspan="3" style="text-align:center;">

        No Data Found

        </td>

        </tr>`;

        document.getElementById("totalSales").innerHTML="₹0";

        document.getElementById("averageSales").innerHTML="₹0";

        document.getElementById("highestSales").innerHTML="₹0";

        document.getElementById("lowestSales").innerHTML="₹0";

        document.getElementById("monthCount").innerHTML="0";

       drawCharts([]);

document.getElementById("insights").innerHTML =
`
<div class="insight">
No Data Available
</div>
`;

return;

    }

    //------------------------------

   const sales = salesData.map(item => Number(item.Sales));

    //------------------------------

    let total=sum(sales);

    let avg=average(sales);

    let high=highest(salesData);

    let low=lowest(salesData);

    //------------------------------

    document.getElementById("totalSales").innerHTML=
    formatCurrency(total);

    document.getElementById("averageSales").innerHTML=
    formatCurrency(avg);

    document.getElementById("highestSales").innerHTML=
    formatCurrency(high.Sales);

    document.getElementById("highestMonth").innerHTML=
    high.Month;

    document.getElementById("lowestSales").innerHTML=
    formatCurrency(low.Sales);

    document.getElementById("lowestMonth").innerHTML=
    low.Month;

    document.getElementById("monthCount").innerHTML=
    salesData.length;

    //------------------------------

    loadTable();

    if(yearFilter.options.length<=1){

    populateFilters();

}
    updateRefreshTime();

    drawCharts(salesData);

    generateAIInsights(salesData);

}
//--------------------------------------------------------------my next code
function loadTable(){

    const tbody = document.getElementById("salesTable");

    tbody.innerHTML = "";

    salesData.forEach(item=>{

        tbody.innerHTML += `

        <tr>

        <td>${item.Month}</td>

        <td>${item.Year}</td>

        <td>${formatCurrency(item.Sales)}</td>

        </tr>

        `;

    });

}//-----------------------------------------------------------------------my code 2
function updateRefreshTime(){

    const now = new Date();

    document.getElementById("refreshTime").innerHTML =
        now.toLocaleString("en-IN",{
            dateStyle:"medium",
            timeStyle:"short"
        });

}
