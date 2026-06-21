const display= document.getElementById('display');

function appendtodisplay(input){

    display.value +=input;
}
function calcculate(){

try{
    display.value=eval(display.value);
}catch(error){
    display.value='error';
}
}

function cleardisplay(){

    display.value='';
}
function deletenumber(){
    display.value=display.value.slice(0,-1);
}