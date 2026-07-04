function generateAIInsights(data){

    const panel=document.getElementById("insights");

    if(!data || data.length===0){

        panel.innerHTML="<div class='ai-card warning'>No Data Available</div>";

        return;

    }

    const sales=data.map(x=>Number(x.Sales));

    const total=sales.reduce((a,b)=>a+b,0);

    const avg=total/sales.length;

    const highest=data.reduce((a,b)=>a.Sales>b.Sales?a:b);

    const lowest=data.reduce((a,b)=>a.Sales<b.Sales?a:b);

    const sorted=[...data].sort((a,b)=>b.Sales-a.Sales);

    const top3=sorted.slice(0,3);

    let biggestIncrease=0;
    let biggestDrop=0;

    let increaseMonth="";
    let dropMonth="";

    for(let i=1;i<data.length;i++){

        let diff=data[i].Sales-data[i-1].Sales;

        if(diff>biggestIncrease){

            biggestIncrease=diff;
            increaseMonth=data[i].Month;

        }

        if(diff<biggestDrop){

            biggestDrop=diff;
            dropMonth=data[i].Month;

        }

    }

    const topRevenue=
    top3.reduce((a,b)=>a+b.Sales,0);

    const contribution=
    ((topRevenue/total)*100).toFixed(1);

    const forecast=
    Math.round(avg*1.08);

    let html="";

    html+=card("🏆 Best Month",
    `${highest.Month} ${highest.Year}`,
    formatCurrency(highest.Sales),
    "success");

    html+=card("📉 Lowest Month",
    `${lowest.Month} ${lowest.Year}`,
    formatCurrency(lowest.Sales),
    "danger");

    html+=card("📊 Average Sales",
    "",
    formatCurrency(avg),
    "info");

    html+=card("🔥 Revenue Concentration",
    "Top 3 Months",
    contribution+"%",
    "primary");

    html+=card("🚀 Biggest Increase",
    increaseMonth,
    formatCurrency(biggestIncrease),
    "success");

    html+=card("⚠ Biggest Drop",
    dropMonth,
    formatCurrency(Math.abs(biggestDrop)),
    "warning");

    html+=card("📈 Revenue Forecast",
    "Next Month",
    formatCurrency(forecast),
    "primary");

    html+=`

    <div class="ai-card recommendation">

    <h4>💡 Recommendation</h4>

    <p>

    Increase inventory before

    <b>${highest.Month}</b>.

    Focus marketing on

    <b>${top3[0].Month}</b>,

    <b>${top3[1].Month}</b>

    and

    <b>${top3[2].Month}</b>.

    </p>

    </div>

    `;

    html+=`

    <div class="ai-card success">

    <h4>🤖 Executive Summary</h4>

    <p>

    Total Revenue

    <b>${formatCurrency(total)}</b>

    across

    <b>${data.length}</b>

    months.

    Average monthly revenue

    <b>${formatCurrency(avg)}</b>.

    Highest performance occurred in

    <b>${highest.Month}</b>.

    Revenue concentration is

    <b>${contribution}%</b>

    in the Top 3 months.

    </p>

    </div>

    `;

    panel.innerHTML=html;

}

function card(title,subtitle,value,color){

return`

<div class="ai-card ${color}">

<h4>${title}</h4>

<p>${subtitle}</p>

<strong>${value}</strong>

</div>

`;

}