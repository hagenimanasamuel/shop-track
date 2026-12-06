//declaration of variables
var shopName = "Musanze phone shop";
var openingYear = 2015;
var isOpen = true;
var manager = "Samuel";
var nextPromo = "Black Friday Sale";
var categoriesCount = 5;

//displaying the type of each variable
console.log(typeof shopName);
console.log(typeof openingYear);
console.log(typeof isOpen);
console.log(typeof manager);
console.log(typeof nextPromo);
console.log(typeof categoriesCount);

//function to convert value to number and return 0 if the result is NaN
function toNumber(value) {
    if (value === null || value === undefined || value === "" || value.length === 0) return 0; // Return 0 if the value is null, undefined, empty string, or has length 0 for guarding the next logics to not throw an error
    var cleanValue = value.length > 0 ? value.replaceAll(" ", "") : ""; // Remove all spaces from the value
    var num = cleanValue.includes(",") ? Number(cleanValue.replace(",", "")) : Number(cleanValue);
    return isNaN(num) ? 0 : num;
}

//testing the function with different values
console.log(toNumber("15000"));
console.log(toNumber("15,000"));
console.log(toNumber(""));
console.log(toNumber(null));
console.log(toNumber("  123  "));

//function to check if the valur is empty or not
function isEmpty(value) {
    var isEmpty = value === null || value === undefined || value === "" || value === 0 || value.length === 0 || isNaN(value) ? true : false;
    return isEmpty;
}

//testing the function with different values
console.log(isEmpty(""));
console.log(isEmpty(null));
console.log(isEmpty(124));

//function to explain comparisons
console.log("Explaining comparisons:");
function explainComparisons() {
    console.log(0 == "");            // because == performs type coercion, it converts the empty string to 0, so 0 == 0 is true
    console.log(0 === "");           // because === checks for both values and types, 0 is a number and "" is a string, so this is false
    console.log(null == undefined);  // because == considers null and undefined equal, so this is true
    console.log(null === undefined); // because === checks for both values and types, null (Null type) and undefined (Undefined type) are different types, so this is false
    console.log("5" * "2");          // because * operator converts both strings to numbers, so "5" * "2" becomes 5 * 2 which is 10
    console.log("5" + 2);            // because + operator with a string performs string concatenation, so "5" + 2 becomes "5" + "2" which is "52"
    console.log(typeof null);        // because typeof null returns "object" due to a historical bug in JavaScript, so this is "object"
    console.log(NaN == NaN);         // because NaN is not equal to anything, including itself, so this is false
    console.log(1 < 2 < 3);          // because < operator is left-associative, so this is evaluated as (1 < 2) < 3, which is true < 3 and then true converted to 1 and becomes 1 < 3, which is true
    console.log(3 > 2 > 1);          // false: evaluated left-to-right as (3 > 2) > 1 -- true > 1 -- 1 > 1 -- false
}


explainComparisons();


//calling the function before declaring it to demonstrate hoisting
console.log("Calling hoisted function:");
hoistedFunction();

/*
Case 1: function declaration.
We call hoistedFunction() before the line where it is declared.
This works because a function declaration is hoisted together with
its body to the top of the scope, so the function already exists
when the call runs. Output: "This function is hoisted!"
*/

function hoistedFunction() {
    console.log("This function is hoisted!");
}

//calling the function expression before declaring it to demonstrate how hoisting does not work with function expressions
console.log("Calling function expression before declaration:");
functionExpression();

/*
Case 2: function expression.
We call functionExpression() before the assignment runs.
This throws "TypeError: functionExpression is not a function" because
only the var name is hoisted, and at that point it is undefined.
The function value is only assigned on the line below, so the call
has to come after the assignment to work.
*/
var functionExpression = function() {
    console.log("This is a function expression!");
};