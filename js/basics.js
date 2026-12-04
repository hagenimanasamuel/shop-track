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
    var cleanValue = value.replaceAll(" ", ""); // Remove all spaces from the value
    var num = cleanValue.includes(",") ? Number(cleanValue.replace(",", "")) : Number(cleanValue);
    return isNaN(num) ? 0 : num;
}

//testing the function with different values
console.log(toNumber(""));