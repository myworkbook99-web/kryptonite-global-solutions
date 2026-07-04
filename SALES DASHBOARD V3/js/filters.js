//=========================================
// FILTERS
//=========================================

const yearFilter = document.getElementById("yearFilter");
const clearFilter = document.getElementById("clearFilter");

/*
=========================================
Populate Dropdowns
=========================================
*/

function populateFilters(){

    const years = [...new Set(masterData.map(x=>x.Year))];

    const months = [...new Set(masterData.map(x=>x.Month))];

    yearFilter.innerHTML =
    `<option value="All">All Years</option>`;

    years.forEach(y=>{

        yearFilter.innerHTML +=
        `<option value="${y}">${y}</option>`;

    });

    const dropdown =
    document.getElementById("monthDropdown");

    dropdown.innerHTML="";

    months.forEach(month=>{

        dropdown.innerHTML += `

        <label class="month-item">

            <input
                type="checkbox"
                class="monthCheck"
                value="${month}">

            ${month}

        </label>

        `;

    });

    document.querySelectorAll(".monthCheck").forEach(box=>{

        box.addEventListener(

            "change",

            applyFilters

        );

    });

}

/*
=========================================
Apply Filters
=========================================
*/

function applyFilters(){

    const year=yearFilter.value;

    const selectedMonths=[

        ...document.querySelectorAll(".monthCheck:checked")

    ].map(x=>x.value);

    salesData=masterData.filter(item=>{

        const yearMatch=

            year==="All" ||

            item.Year===year;

        const monthMatch=

            selectedMonths.length===0 ||

            selectedMonths.includes(item.Month);

        return yearMatch && monthMatch;

    });

    calculateDashboard();

}

/*
=========================================
Reset Filters
=========================================
*/

function resetFilters(){

    yearFilter.value="All";

   document.querySelectorAll(".monthCheck").forEach(box=>{

        box.checked=false;

    });


    salesData=[...masterData];

    calculateDashboard();

}

/*
=========================================
Events
=========================================
*/

yearFilter.addEventListener(

"change",

applyFilters

);

clearFilter.addEventListener(

"click",

resetFilters

);

/*
=========================================
Open / Close Dropdown
=========================================
*/


const monthButton=document.getElementById("monthButton");

const monthDropdown=document.getElementById("monthDropdown");

monthButton.onclick=function(){

    monthDropdown.classList.toggle("show");

};

document.addEventListener("click",function(e){

    if(!monthButton.contains(e.target) &&
       !monthDropdown.contains(e.target)){

        monthDropdown.classList.remove("show");

    }

});