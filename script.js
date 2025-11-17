function updateDisplay(){

    const top = document.getElementById("top");
    let result = document.createElement("p");
    result.textContent = "";
    result.id = "result";
    result.className = "result";
    top.appendChild(result);

    let button1 = document.getElementById("button1");
    let button2 = document.getElementById("button2");
    let button3 = document.getElementById("button3");
    let button4 = document.getElementById("button4");
    let button5 = document.getElementById("button5");
    let button6 = document.getElementById("button6");
    let button7 = document.getElementById("button7");
    let button8 = document.getElementById("button8");
    let button9 = document.getElementById("button9");
    let button0 = document.getElementById("button0");
    let buttondot = document.getElementById("button.");
    let buttonadd = document.getElementById("button+");
    let buttonsub = document.getElementById("button-");
    let buttondiv = document.getElementById("button/");
    let buttonmul = document.getElementById("button*");
    let buttonequal = document.getElementById("button=");


    var preValue = 0;
    let preOp = "+";
    var num1 = 0;

    button1.addEventListener("click",function(){
        result.textContent = result.innerHTML + "1";
        });

    button2.addEventListener("click",function(){
        result.textContent = result.innerHTML + "2";
        });

    button3.addEventListener("click",function(){
        result.textContent = result.innerHTML + "3";
        });

    button4.addEventListener("click",function(){
        result.textContent = result.innerHTML + "4";
        });

    button5.addEventListener("click",function(){
        result.textContent = result.innerHTML + "5";
        });

    button6.addEventListener("click",function(){
        result.textContent = result.innerHTML + "6";
        });

    button7.addEventListener("click",function(){
        result.textContent = result.innerHTML + "7";
        });

    button8.addEventListener("click",function(){
        result.textContent = result.innerHTML + "8";
        });

    button9.addEventListener("click",function(){
        result.textContent = result.innerHTML + "9";
        });

    button0.addEventListener("click",function(){
        result.textContent = result.innerHTML + "0";
        });

    buttondot.addEventListener("click",function(){
        result.textContent = result.innerHTML + ".";
    });

    buttonadd.addEventListener("click",function(){
        num1 = result.innerHTML;
        result.textContent = "";
        preOp = "+";
    });

    buttonsub.addEventListener("click",function(){
        num1 = result.innerHTML;
        result.textContent = "";
        preOp = "-";
    });

    buttondiv.addEventListener("click",function(){
        num1 = result.innerHTML;
        result.textContent = "";
        preOp = "/";
    });

    buttonmul.addEventListener("click",function(){
        num1 = result.innerHTML;
        result.textContent = "";
        preOp = "*";
    });

    buttonequal.addEventListener("click",function(){
        var num2 = result.innerHTML;
        if (preOp == "+"){
            result.textContent = "";
            preValue = Number.parseFloat(num1) + Number.parseFloat(num2);
            result.textContent = preValue;
        }
        if (preOp == "-"){
            result.textContent = "";
            preValue = Number.parseFloat(num1) - Number.parseFloat(num2);
            result.textContent = preValue;
        }
        if (preOp == "/"){
            result.textContent = "";
            preValue = Number.parseFloat(num1) / Number.parseFloat(num2);
            result.textContent = preValue;
        }
        if (preOp == "*"){
            result.textContent = "";
            preValue = Number.parseFloat(num1) * Number.parseFloat(num2);
            result.textContent = preValue;
        }
    });


        
}