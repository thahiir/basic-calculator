function onlyNumberKey(evt){
    var ASCIICode =(evt.which) ?evt.which : evt.keyCode;
    if(ASCIICode >31 && (ASCIICode<48 || ASCIICode>57))
        return false;
    return true;
}
function add(){
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    const rslt = num1 + num2;
    document.getElementById("result").value = rslt;
}
function sub(){
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    const rslt = num1 - num2;
    document.getElementById("result").value = rslt;
}
function mul(){
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    const rslt = num1 * num2;
    document.getElementById("result").value = rslt;
}
function div(){
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    const rslt = num1 / num2;
    document.getElementById("result").value = rslt;
}
