// Original data (Never modify this)
let masterData = [];

// Current filtered data
let salesData = [];

const excelInput=document.getElementById("excelFile");

excelInput.addEventListener("change",readExcel);

function readExcel(e){

    const file=e.target.files[0];

    if(!file) return;

    const reader=new FileReader();

    reader.onload=function(event){

        const data=new Uint8Array(event.target.result);

        const workbook=XLSX.read(data,{type:'array'});

        const sheet=workbook.Sheets[workbook.SheetNames[0]];

        const json=XLSX.utils.sheet_to_json(sheet);

       masterData = [];

		json.forEach(row => {

   		 masterData.push({

      		  Month: String(row.Month),

      		  Sales: Number(row.Sales),

     		   Year: String(row.Year)

   		 });

		});

		// Initially show all records
		salesData = [...masterData];

		calculateDashboard();
	 };

    reader.readAsArrayBuffer(file);

}