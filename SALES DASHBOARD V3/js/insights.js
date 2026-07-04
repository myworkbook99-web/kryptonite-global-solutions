function generateInsights(){

    let high=highest(salesData);

    let low=lowest(salesData);

    let total=sum(salesData.map(x=>x.Sales));

    document.getElementById("insights").innerHTML=`

    <div class="insight">

    Highest Sales :
    <b>${high.Month}</b>

    </div>

    <div class="insight">

    Lowest Sales :
    <b>${low.Month}</b>

    </div>

    <div class="insight">

    Total Sales :

    <b>${formatCurrency(total)}</b>

    </div>

    <div class="insight">

    Months Analysed :

    <b>${salesData.length}</b>

    </div>

    `;

}