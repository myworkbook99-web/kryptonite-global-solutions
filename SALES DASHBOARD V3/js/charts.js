//========================================
// charts.js
// Sales Dashboard Charts
// Using ApexCharts
//========================================

let lineChart = null;
let barChart = null;
let pieChart = null;

/*
==========================================
Main Function
==========================================
*/

function drawCharts(data = salesData){

    drawLineChart(data);

    drawBarChart(data);

    drawPieChart(data);


}


/*
==========================================
Chart Theme
==========================================
*/

function updateChartTheme(mode){

const theme=

mode==="dark"

?

"dark"

:

"light";

[lineChart,barChart,pieChart].forEach(chart=>{

if(chart){

chart.updateOptions({

theme:{

mode:theme

}

});

}

});

}




/*
==========================================
Prepare Data
==========================================
*/

function getChartData(data){

    const months = [];
    const sales = [];

    data.forEach(item=>{

        months.push(item.Month);
        sales.push(Number(item.Sales));

    });

    return {

        months,
        sales

    };

}

/*
==========================================
Indian Currency
==========================================
*/

function currency(value){

    return "₹ " + Number(value).toLocaleString("en-IN",{

        minimumFractionDigits:2,
        maximumFractionDigits:2

    });

}

/*
==========================================
Destroy Chart
==========================================
*/

function destroyChart(chart){

    if(chart){

        chart.destroy();

    }

}
/*
==========================================
LINE CHART
==========================================
*/

function drawLineChart(data){

    destroyChart(lineChart);

    const chartData = getChartData(data);

    const options={

        chart:{

            type:"area",

            height:370,

            toolbar:{

                show:false

            },

            zoom:{

                enabled:false

            },

            animations:{

                enabled:true,

                easing:"easeinout",

                speed:1000

            }

        },

        series:[

            {

                name:"Sales",

                data:chartData.sales

            }

        ],

        xaxis:{

            categories:chartData.months,

            labels:{

                style:{

                    fontSize:"13px"

                }

            }

        },

        yaxis:{

            labels:{

                formatter:function(value){

                    return currency(value);

                }

            }

        },

        stroke:{

            width:4,

            curve:"smooth"

        },

        markers:{

            size:5,

            hover:{

                size:8

            }

        },

        colors:["#2563EB"],

        fill:{

            type:"gradient",

            gradient:{

                shadeIntensity:1,

                opacityFrom:0.6,

                opacityTo:0.08,

                stops:[0,90,100]

            }

        },

        grid:{

            borderColor:"#E2E8F0",

            strokeDashArray:5

        },

        dataLabels:{

            enabled:false

        },

        tooltip:{

            theme:"light",

            y:{

                formatter:function(value){

                    return currency(value);

                }

            }

        },

        title:{

            text:"Monthly Sales Trend",

            align:"left",

            style:{

                fontSize:"18px",

                fontWeight:600

            }

        }

    };

    lineChart = new ApexCharts(

        document.querySelector("#lineChart"),

        options

    );

    lineChart.render();

}
/*
==========================================
BAR CHART
==========================================
*/

function drawBarChart(data){

    destroyChart(barChart);

    const chartData = getChartData(data);

    const options = {

        chart:{

            type:'bar',

            height:370,

            toolbar:{
                show:false
            },

            animations:{
                enabled:true,
                speed:900
            }

        },

        series:[{

            name:'Sales',

            data:chartData.sales

        }],

        xaxis:{

            categories:chartData.months,

            labels:{

                style:{
                    fontSize:'13px'
                }

            }

        },

        yaxis:{

            labels:{

                formatter:function(value){

                    return currency(value);

                }

            }

        },

        plotOptions:{

            bar:{

                borderRadius:8,

                borderRadiusApplication:'end',

                horizontal:false,

                distributed:true,

                columnWidth:'55%'

            }

        },

        colors:[

            "#2563EB",
            "#10B981",
            "#F59E0B",
            "#EF4444",
            "#8B5CF6",
            "#06B6D4",
            "#22C55E",
            "#F97316",
            "#EC4899",
            "#14B8A6",
            "#6366F1",
            "#84CC16"

        ],

        dataLabels:{

            enabled:true,

            formatter:function(value){

                return currency(value);

            },

            offsetY:-20,

            style:{

                fontSize:'11px',

                colors:['#374151']

            }

        },

        legend:{

            show:false

        },

        tooltip:{

            y:{

                formatter:function(value){

                    return currency(value);

                }

            }

        },

        grid:{

            borderColor:"#E5E7EB",

            strokeDashArray:5

        },

        title:{

            text:"Sales Comparison",

            align:"left",

            style:{

                fontSize:"18px",

                fontWeight:600

            }

        }

    };

    barChart = new ApexCharts(

        document.querySelector("#barChart"),

        options

    );

    barChart.render();

}

/*
==========================================
DONUT CHART
==========================================
*/

function drawPieChart(data){

    destroyChart(pieChart);

    const chartData = getChartData(data);

    const totalSales = chartData.sales.reduce((a,b)=>a+b,0);

    const options={

        chart:{
            type:'donut',
            height:380
        },

        series:chartData.sales,

        labels:chartData.months,

        legend:{

            position:'bottom',

            fontSize:'13px',

            fontWeight:500

        },

        colors:[

            '#2563EB',
            '#10B981',
            '#F59E0B',
            '#EF4444',
            '#8B5CF6',
            '#06B6D4',
            '#22C55E',
            '#EC4899',
            '#6366F1',
            '#F97316',
            '#84CC16',
            '#14B8A6'

        ],

        stroke:{
            width:2,
            colors:['#ffffff']
        },

        dataLabels:{

            enabled:true,

            formatter:function(val){

                return val.toFixed(1)+"%";

            }

        },

        plotOptions:{

            pie:{

                donut:{

                    size:'65%',

                    labels:{

                        show:true,

                        name:{
                            show:true,
                            fontSize:'16px'
                        },

                        value:{
                            show:true,
                            fontSize:'18px',
                            formatter:function(value){

                                return currency(value);

                            }
                        },

                        total:{

                            show:true,

                            label:'Total',

                            formatter:function(){

                                return currency(totalSales);

                            }

                        }

                    }

                }

            }

        },

        tooltip:{

            y:{

                formatter:function(value){

                    return currency(value);

                }

            }

        },

        title:{

            text:'Sales Contribution',

            align:'left',

            style:{

                fontSize:'18px',

                fontWeight:600

            }

        },

        responsive:[

            {

                breakpoint:768,

                options:{

                    chart:{

                        height:320

                    },

                    legend:{

                        position:'bottom'

                    }

                }

            }

        ]

    };

    pieChart = new ApexCharts(

        document.querySelector("#pieChart"),

        options

    );

    pieChart.render();

}

