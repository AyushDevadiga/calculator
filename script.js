const inputValue=document.getElementById('inputscreen');
const subValue=document.getElementById('disscreen');
var flag=true;
var change=document.getElementById('historypart');
const historyContent = document.getElementById('historyDiv');
function getValue(val){
    if(inputValue.value=="0"){
        inputValue.value=val;
    }
    else{
        inputValue.value+=val;
    }
}

function clearAll(){
    inputValue.value=0;
    subValue.value="";
}
function solve(){
    var equation=inputValue.value;
    var answer=eval(equation);
    subValue.value=equation+"=";
    inputValue.value=answer;
     showHistory(equation, answer)
}
function on(){
    if(flag){
        change.style.display='block';

    }
    else{
        change.style.display='none';
    }
    flag=!flag;

}
function showHistory(equation, answer) {
    historyContent.innerHTML += `
        <div class="hist">
            <p>${equation} =</p>
            <p>${answer}</p>
        </div>
    `;
}
function clearHistory() {
    const entries = document.querySelectorAll('#historyDiv .his');
    if (entries.length > 0) {
        const confirmDelete = confirm("Are you sure you want to delete history?");
        if (confirmDelete) {
            historyContent.innerHTML = "";
        }
    }
}