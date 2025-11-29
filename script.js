const display = document.getElementById("display");
const parser = new exprEval.Parser()
function append(text){
    if(display.value == "Error"){
        display.value = '';
    }
    display.value+=text;
}
function clrinput(){
    display.value = '';
}
function solve(){
    try{
        display.value = parser.evaluate(display.value);
    }
    catch(err){
        display.value = "Error";
    }
}