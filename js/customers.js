// var customers = [
//   { id: "C001", name: "Aline Uwase", email: "aline@example.com", tier: "gold", address: { city: "Kigali", district: "Gasabo" } },
//   { id: "C002", name: "Eric Mugisha", email: "eric@example.com", tier: "silver", address: { city: "Kigali", district: "Kicukiro" } },
//   { id: "C003", name: "Diane Ishimwe", email: "  diane@example.com ", tier: "bronze", address: { city: "Musanze" } },
//   { id: "C004", name: "Patrick Niyonzima", email: "PATRICK@EXAMPLE.COM", tier: "gold" }
// ];

// var i;
// for (i = 0; i < customers.length; i++) {
//     console.log(describeCustomer(customers[i]));
// }

/*
This function describes a customer in one line.

The format is:
  name (tier) - city, district

But we have to be careful because some customers
in our data are missing things:

- One customer has no address at all.
  In that case we show "Unknown" instead of city, district.

- One customer has an address with a city but no district.
  In that case we show only the city, no comma.

So before we read address.city or address.district,
we check that address actually exists.
We use typeof customer.address !== "undefined" to check.
If we don't check, the code crashes on Patrick.
*/
function describeCustomer(customer) {
    var name = customer.name;
    var tier = customer.tier;

    // start with "Name (tier)"
    var result = name + " (" + tier + ") - ";

    // check if address exists before reading it
    if (typeof customer.address === "undefined" || customer.address === null) {
        result = result + "Unknown";
        return result;
    }

    var city = customer.address.city;
    var district = customer.address.district;

    // check if district exists
    if (typeof district === "undefined") {
        // only city
        result = result + city;
    } else {
        // city and district
        result = result + city + ", " + district;
    }

    return result;
}

/*
This function cleans up an email address.

Two things we fix:
1. Remove spaces from the start and end.
   We use trim() for that. trim() only removes
   spaces at the edges, not in the middle.
2. Make everything lowercase.
   We use toLowerCase() for that.

So "  PATRICK@EXAMPLE.COM " becomes "patrick@example.com".

We do trim() first, then toLowerCase().
The order doesn't really matter here, but trim first
is cleaner because then we work on the real email.
*/

function normalizeEmail(email) {
    if (typeof email !== "string") {
        return "";
    }
    var cleaned = email.trim();
    var lower = cleaned.toLowerCase();
    return lower;
}

console.log(normalizeEmail(123));