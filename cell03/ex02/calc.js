function calc(){
    let firstoption = Number(document.getElementById("firstoption").value);
    let secondoption = Number(document.getElementById("secondoption").value);
    let operators = document.getElementById("operators").value;
    let results = 0;

    if ( firstoption < 0 || secondoption <0 || !Number.isInteger(firstoption) || !Number.isInteger(secondoption)){
        alert("Error :(");
        console.log("Error :(");
        return;
    }

    if ((operators == "/" || operators == "%") && secondoption == 0){
    alert("It's over 9000!");
    console.log("It's over 9000!");
    return;
    }


    if (operators == "+") results = firstoption + secondoption;
    else if (operators == "-") results = firstoption - secondoption;
    else if (operators == "*") results = firstoption * secondoption;
    else if (operators == "/") results = firstoption / secondoption;
    else if (operators == "%") results = firstoption % secondoption;

    alert(results);
    console.log(results);

}

function countdown(){
    alert("Please, use me.....");
}