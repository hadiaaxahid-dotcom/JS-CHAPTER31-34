var a=new Date();
var b=a.getMonth();
var c=["January","February","March","April","May","June","July","August","September","October","November","December"];
document.write("<h1>K-ELECTRIC BILL!</h1><br> Customer Name:ABC <br> Month:"+c[b]+"<br> Number of units:410<br> Charges per unit:16<br><br> Net Amount Payable (within Due Date): "+(410*16)+"<br> Late Payment Surcharge:350<br> Gross Amount Payable (after Due Date): "+((410*16)+350));
