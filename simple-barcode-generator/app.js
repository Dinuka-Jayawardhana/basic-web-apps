 document.getElementById("btn_Submit").addEventListener('click',function(){
    let val=document.getElementById("txt-input").value;
    JsBarcode("#barcode",val);
    //document.getElementById("hide").style.display="none"
 })
 