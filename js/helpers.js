//returns the discount rate based on the customer's tier
function getDiscountRate(tier) {
	switch (tier) {
		case "gold":
			return 0.10;
		case "silver":
			return 0.05;
		case "bronze":
			return 0;
		default:
			return 0;
	}
}

// Returns the appropriate stock status based on the available quantity of a product.
function stockLabel(stock) {
	if (stock < 0) {
		return "Invalid stock";
	} else if (stock === 0) {
		return "Out of stock";
	} else if (stock >= 1 && stock <= 5) {
		return "Low stock";
	} else if (stock <= 20) {
		return "In stock";
	} else {
		return "Plenty";
	}
}

// Counts and returns the number of products that have stock greater than zero.
function countInStock(list) {
	var counter = 0;

	for (var i = 0; i < list.length; i++) {
		if (list[i].stock > 0) {
			counter++;
		}
	}
	return counter;
}

// Finds and returns the first product with zero stock, or null if none is found.
function findFirstOutOfStock(list) {
	var firstProduct = null;
	for (var i = 0; i < list.length; i++) {
		if (list[i].stock === 0) {
			firstProduct = list[i];
			break;
		}
	}
	return firstProduct;
}

// Prints the names of products that do not belong to the specified category.
function printNamesExcept(list, category) {
	for (var i = 0; i < list.length; i++) {
		if (list[i].category === category) {
			continue;
		}
	}
	console.log(list[i].name);
}

// Calculates and returns the total quantity of items in an order.
function sumQuantities(order) {
	var totalQty = 0;
	for (var i = 0; i < order.items.length; i++) {
		totalQty += order.items[i].qty;
	}
	return totalQty;
}

// Calculates and returns the total price of all items in an order.
function orderTotal(order, list) {
	var total = 0;

	for (var i = 0; i < order.items.length; i++) {
		for (var j = 0; j < list.length; j++) {
			if (order.items[i].productId === list[j].id) {
				total += order.items[i].qty * list[j].price;
			}
		}
	}
	return total;
}

// Counts down from the given number and prints "Sold out!" when finished.
function countdownStock(n) {
	while (n > 0) {
		console.log(n);
		n--;
	}
	console.log("Sold out!"); s
}

// Keeps asking the user for a number between 1 and 10 until a valid number is entered.
function askUntilValid() {
	do {
		var number = Number(prompt("Enter a number between 1 and 10: "));
	} while (isNaN(number) || number < 1 || number > 10);

	return number;
};

// Prints an n × n multiplication table using nested for loops.
function multiplicationTable(n) {
	for (var i = 1; i <= n; i++) {
		var row = "";
		for (var j = 1; j <= n; j++) {
			row += (i * j) + " ";
		}
		console.log(row);
	}
}

// Formats a number as Rwandan francs with manually added thousands separators.
function formatPrice(amount) {
	var amountString = String(amount);
	var formatted = "";

	for (var i = 0; i < amountString.length; i++) {
		if (amountString.length > 3 && i === amountString.length - 3) {
			formatted += ",";
		}
		formatted += amountString[i];
	}

	return "RWF " + formatted;
}

// Converts a date from YYYY-MM-DD format to DD Mon YYYY format.
function formatDate(dateString) {
	var parts = dateString.split("-");

	var months = [
		"Jan", "Feb", "Mar", "Apr", "May", "Jun",
		"Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
	];

	return parts[2] + " " + months[parts[1] - 1] + " " + parts[0];
}

// Converts text into a lowercase with hyphens.
function slugify(text) {
	var lowerText = text.toLowerCase().trim();
	var words = lowerText.split(" ");

	return words.join("-");
}

// Adds together any number of arguments passed to the function.
function sumAll() {
	var total = 0;
	for (var i = 0; i < arguments.length; i++) {
		total += arguments[i];
	}
	return total;
}

// Calls a given function repeatedly for the specified number of times.
function repeat(fn, times) {
	for (var i = 0; i < times; i++) {
		fn(i);
	}
}

// Applies a given function to every item in a list and returns a new list.
function applyToEach(list, fn) {
	var newList = [];

	for (var i = 0; i < list.length; i++) {
		newList.push(fn(list[i]));
	}
	return newList;
}

// Creates an ID generator that increases its counter each time it is called.
function createIdGenerator(prefix) {
	var counter = 5;

	return function () {
		counter++;
		return prefix + String(counter).padStart(3, "0");
	};
}

// Creates a counter with increment, decrement, and getValue methods.
function makeCounter() {
	var count = 0;
	return {
		increment: function () {
			count++;
		},
		decrement: function () {
			count--;
		},
		getValue: function () {
			return count;
		}

	}
}

// Returns a function that executes the given function only once.
function once(fn) {
	var hasRun = false;
	return function () {
		if (hasRun === false) {
			fn();
			hasRun = true;
		}
	};
}


// Declares a global variable.
var message = "I am global";

// Demonstrates global and local scope.
function showScope() {
	// Declares a local variable with the same name as the global variable.
	var message = "I am local";

	// Prints the local variable.
	console.log(message);
}

// Calls the function.
showScope();

// Demonstrates what happens when we forget to use var.
function changeMessage() {
	// Changes the existing global variable without declaring a new variable.
	message = "I am changed";
	console.log(message);
}

// Calls the function.
changeMessage();

// Prints the updated global variable.
console.log(message);
