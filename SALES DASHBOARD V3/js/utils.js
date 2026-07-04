// Indian Currency Format

function formatCurrency(value){

    return "₹ " + Number(value).toLocaleString('en-IN',{
        minimumFractionDigits:2,
        maximumFractionDigits:2
    });

}

// Sum

function sum(arr){

    return arr.reduce((a,b)=>a+b,0);

}

// Average

function average(arr){

    if(arr.length===0) return 0;

    return sum(arr)/arr.length;

}

// Highest

function highest(data){

    return data.reduce((a,b)=>a.Sales>b.Sales?a:b);

}

// Lowest

function lowest(data){

    return data.reduce((a,b)=>a.Sales<b.Sales?a:b);

}