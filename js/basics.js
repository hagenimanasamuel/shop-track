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
    if(value === null || value === undefined || value === "" || value.length === 0) return 0; // Return 0 if the value is null, undefined, empty string, or has length 0 for guarding the next logics to not throw an error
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