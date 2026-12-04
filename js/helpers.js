//returns the discount rate based on the customer's tier
function getDiscountRate(tier) {
	switch (tier){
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
function stockLabel (stock) {
	if (stock < 0){
		return "Invalid stock";
	} else if (stock === 0){
		return "Out of stock";
	} else if (stock >= 1 && stock <= 5) {
		return "Low stock";
	} else if (stock <=20) {
		return "In stock";
	} else {
		return "Plenty";
	}
}