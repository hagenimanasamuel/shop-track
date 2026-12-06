// Some array methods change the original array, meaning the existing array is modified.
// Examples: push() adds an item, splice() adds or removes items, sort() arranges items, and reverse() reverses their order.

// Other array methods return a new array without changing the original array.
// Examples: slice() copies items, concat() combines arrays, map() transforms items, and filter() selects items that meet a condition.

// Returns products that have stock greater than zero.
function getInStock(list) {
	return list.filter(function (item) {
		return item.stock > 0;
	});
}

// Returns products with stock above zero and at or below the given threshold.
function getLowStock(list, threshold = 5) {
	return list.filter(function (item) {
		return item.stock > 0 && item.stock <= threshold;
	});
}

// Finds and returns a product by its ID, or null if it does not exist.
function findById(list, id) {
	for (var i = 0; i < list.length; i++) {
		if (list[i].id === id) {
			return list[i];
		}
	}
	return null;
}

// Returns a new array containing only the product names.
function getNames(list) {
	return list.map(function (item) { return item.name });
}

// Calculates the total value of all products currently in stock.
function totalInventoryValue(list) {
	return list.reduce(function (total, item) {
		return total + (item.price * item.stock);
	}, 0);
}

// Groups products into arrays based on their categories.
function groupByCategory(list) {
	var groups = {};
	list.forEach(function (item) {
		if (!groups[item.category]) {
			groups[item.category] = [];
		}
		groups[item.category].push(item);
	});
	return groups;
}

// Collects all unique product tags and returns them alphabetically.
function allTags(list) {
	var tags = [];

	list.forEach(function (item) {
		item.tags.forEach(function (tag) {
			if (tags.indexOf(tag) === -1) {
				tags.push(tag);
			}
		});
	});

	return tags.sort();
}

// Sorts products by price and returns a new array without changing the original.
function sortByPrice(list, direction) {
	var sorted = list.slice().sort(function (a, b) {
		if (direction === "asc") {
			return a.price - b.price;
		} else {
			return b.price - a.price;
		}
	});
	return sorted;
}

// Searches products by name or tags without considering letter case.
function search(list, query) {
	var searchItem = query.toLowerCase();

	return list.filter(function (item) {
		return item.name.toLowerCase().includes(searchItem) || item.tags.some(function (tag) {
			return tag.toLowerCase().includes(searchItem);
		});
	})
}

// Checks whether at least one product belongs to the given category.
function hasCategory(list, category) {
	return list.some(function (item) {
		return item.category === category;
	});
}

// Checks whether every product costs at or below the maximum price
function allAffordable(list, maxPrice) {
	return list.every(function (item) {
		return item.price <= maxPrice;
	});
}

// Returns the product with the lowest price.
function cheapest(list) {
	var cheapestProduct = list[0];
	for (var i = 1; i < list.length; i++) {
		if (list[i].price < cheapestProduct.price) {
			cheapestProduct = list[i];
		}
	}
	return cheapestProduct;
}

// Returns the product with the greatest price.
function mostExpensive(list) {
	var expensiveProduct = list[0];
	for (var i = 1; i < list.length; i++) {
		if (list[i].price > expensiveProduct.price) {
			expensiveProduct = list[i];
		}
	}
	return expensiveProduct;
}

// Returns a copied list with the stock of the specified product increased.
function restock(list, id, qty) {
	var copiedList = list.slice();
	for (var i = 0; i < copiedList.length; i++) {
		if (copiedList[i].id === id) {
			copiedList[i].stock += qty;
		}
	}
	return copiedList;
}

// Returns a copied list with the product matching the given ID removed.
function removeProduct(list, id) {
	var copiedList = list.slice();
	for (var i = 0; i < copiedList.length; i++) {
		if (copiedList[i].id === id) {
			copiedList.splice(i, 1);
			break;
		}
	}
	return copiedList;
}

// Returns a new list with the given product added at the end.
function addProduct(list, product) {
	var newList = list.concat(product);
	return newList;
}

// Sorts products by stock quantity in ascending order using Bubble Sort.
function bubbleSortByStock(list) {
	var copiedList = list.slice();
	for (var i = 0; i < copiedList.length - 1; i++) {
		for (var j = 0; j < copiedList.length - 1-i; j++) {
			if(copiedList[j].stock > copiedList[j+1].stock){
				var temp = copiedList[j];
				copiedList[j] = copiedList[j+1];
				copiedList[j+1] = temp;
			}
		}
	}
	return copiedList;
}