let result = document.querySelector("#result");

let buttons = document.querySelectorAll("button");

let ac = document.querySelector("#ac");
let del = document.querySelector("#del");
let equal = document.querySelector("#equal");
buttons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        if (btn !== ac && btn !== del && btn !== equal)
        result.value += btn.value;
    });
});
ac.addEventListener("click",function(){
    result.value="";
})
del.addEventListener("click",function(){
    result.value = result.value.slice(0, -1);
})
equal.addEventListener("click",function(){
    try {
        result.value = eval(result.value);
    }
    catch {
        result.value = "Error";
    }
});