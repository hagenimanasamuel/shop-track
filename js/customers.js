var customers = [
    { id: "C001", name: "Aline Uwase", email: "aline@example.com", tier: "gold", address: { city: "Kigali", district: "Gasabo" } },
    { id: "C002", name: "Eric Mugisha", email: "eric@example.com", tier: "silver", address: { city: "Kigali", district: "Kicukiro" } },
    { id: "C003", name: "Diane Ishimwe", email: "  diane@example.com ", tier: "bronze", address: { city: "Musanze" } },
    { id: "C004", name: "Patrick Niyonzima", email: "PATRICK@EXAMPLE.COM", tier: "gold" }
];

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

/*
This function hides the name part of an email
but keeps the first letter and the @domain.

Example: "aline@example.com" -> "a****@example.com"

Steps:
1. Find where @ is with indexOf("@"). Call it atIndex.
2. The name part is everything before @, so slice(0, atIndex).
3. Keep the first letter of the name: name[0].
4. Count how many stars we need: name.length - 1,
   because we keep the first letter.
5. Build the stars with a loop.
6. The domain part is everything from @ onward: slice(atIndex).
7. Put first letter + stars + domain together.

If the name is only 1 letter, we show just that letter
and no stars, because there is nothing to hide.
*/
function maskEmail(email) {
    var atIndex = email.indexOf("@");

    // name is everything before @
    var name = email.slice(0, atIndex);

    // domain is everything from @ onward
    var domain = email.slice(atIndex);

    // keep the first letter
    var first = name[0];

    // build the stars for the rest of the name
    var stars = "";
    var i;
    for (i = 1; i < name.length; i++) {
        stars = stars + "*";
    }

    return first + stars + domain;
}

// console.log(maskEmail("aline@example.com"));  


/*
We want to check three things about the email:

1. It has exactly one @.
   So indexOf("@") must find one, and lastIndexOf("@")
   must be the same position. If they differ, there are two @.

2. It has a dot somewhere after the @.
   So we look at the part after @ and check indexOf(".") on it.

3. It has no spaces at all.
   So indexOf(" ") must be -1.

We do these checks in a clear order and return false
as soon as one fails. That way the code reads top to bottom
like a checklist.
*/
function isValidEmail(email) {
    // must be a string
    if (typeof email !== "string") {
        return false;
    }

    // check 1: no spaces anywhere
    if (email.indexOf(" ") !== -1) {
        return false;
    }

    // check 2: exactly one @
    var firstAt = email.indexOf("@");
    var lastAt = email.lastIndexOf("@");

    // no @ at all, or more than one @
    if (firstAt === -1 || firstAt !== lastAt) {
        return false;
    }

    // check 3: at least one dot after the @
    var afterAt = email.slice(firstAt + 1);
    if (afterAt.indexOf(".") === -1) {
        return false;
    }

    // all checks passed
    return true;
}

// console.log(isValidEmail(" aline@example.com"));

//function for getting the initial name by combining the all first letter in whole names after space

function getInitials(name) {
    var arrName = name.split(" ");
    var initName = arrName.map(n => n[0]).join("");
    return initName;
}

// console.log(getInitials("Aline Uwase"))


/*
We want to count how many keys belong directly to obj.

We use for...in to loop over keys. But for...in also
walks up the prototype chain, so it can see keys the
object didn't set itself. That's why on every loop we
check hasOwnProperty - we only count a key if it truly
belongs to obj.

We call it as Object.prototype.hasOwnProperty.call(obj, key)
instead of obj.hasOwnProperty(key). This is the safe form.
If obj had its own key named "hasOwnProperty", calling
obj.hasOwnProperty would break, but the prototype form
never breaks.

We start count at 0 and add 1 for each own key we find.
*/
function countKeys(obj) {
    var count = 0;
    var key;

    for (key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            count = count + 1;
        }
    }

    return count;
}

// console.log(countKeys({ a: 1, b: 2, c: 3 })); 
// console.log(countKeys({}));                 
// console.log(countKeys({ name: "Aline" }));     



/*
We want to make a new object that has only the keys
the caller asked for, taking the values from obj.

We use a loop over the keys array, not over obj,
because the caller decides which keys they want.

For each requested key:
- we check that obj really has that key
  (using the safe hasOwnProperty form from before)
- if it does, we copy obj[key] into the result

If the key is missing, we skip it. We don't add
undefined. That way the result only contains real keys.

The original obj is never changed. we only read from it.
*/
function pick(obj, keys) {
    var result = {};
    var i;

    for (i = 0; i < keys.length; i++) {
        var key = keys[i];

        // only copy the key if obj actually has it
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            result[key] = obj[key];
        }
    }

    return result;
}


// var product = {
//     id: "P001",
//     name: "Wireless Mouse",
//     category: "accessories",
//     price: 15000,
//     stock: 25,
//     tags: ["wireless", "usb"]
// };

// console.log(pick(product, ["id", "stock"]));



//Makes a shallow copy of obj using a for...in loop.
function copyObject(obj) {
    var result = {};
    var key;

    for (key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            result[key] = obj[key];
        }
    }

    return result;
}

// var original = { a: 1, b: 2, c: "hello" };
// var copy = copyObject(original);

// console.log(copy === original);

// copy.a = 99;
// copy.c = "changed";

// console.log(original.a);
// console.log(original.c);
// console.log(copy.a); 
// console.log(copy.c);

/*
For above function: 
 We create an empty result object, then loop over obj's keys
and copy each value into result. Because result is a different
object from obj, changing result does NOT change obj.

We use the safe hasOwnProperty form so we don't copy
inherited keys by accident (same pattern as countKeys and pick).

Proof the original is not changed:
  var original = { a: 1, b: 2 };
  var copy = copyObject(original);
  copy.a = 99;
  console.log(original.a);  // still 1, not 99
  console.log(copy.a);      // 99

The copy is a new object (copy !== original), so writing
copy.a only touches the copy. original.a stays 1.

Note: this is a SHALLOW copy. If a value is itself an object
or array, both original and copy point to the same inner object,
so editing inside that inner object would show up in both.
 */


//Adds a key to obj whose name is only known at runtime.
function addKey(obj, key, value) {
    obj[key] = value;
}

var product = { id: "P001" };

var dynamicKey = "price";
addKey(product, dynamicKey, 15000);
// console.log(product);

/*
We use bracket notation: obj[key] = value.
With dot notation (obj.key) JavaScript would create a
key literally named "key". With brackets, JavaScript
uses the VALUE of the key variable as the key name.

Example:
  var obj = {};
  var name = "email";
  addKey(obj, name, "a@x.com");
  // obj is now { email: "a@x.com" }

The function modifies obj directly and returns nothing.
*/




/*
Finds a customer in the list whose email matches.

We normalize BOTH sides before comparing:
- the email we are looking for
- each customer's email in the list
*/
function findCustomerByEmail(list, email) {
    var wanted = normalizeEmail(email);
    var i;

    for (i = 0; i < list.length; i++) {
        var current = normalizeEmail(list[i].email);
        if (current === wanted) {
            return list[i];
        }
    }

    return null;
}

/*

This way "  PATRICK@EXAMPLE.COM " matches "patrick@example.com".
Without normalizing both sides, the spaces and uppercase would
make the comparison fail even though the emails are the same.

We loop over the list and return the first match.
If nothing matches, we return null.

*/

// console.log(findCustomerByEmail(customers, "aline@example.com"));
// console.log(findCustomerByEmail(customers, "  PATRICK@example.com  "));


/*
Counts customers per tier and returns an object like
{ gold: 2, silver: 1, bronze: 1 }.
*/
function customersByTier(list) {
    var counts = {};
    var i;

    /*
    We loop over the list. For each customer, we look at
    customer.tier. If that tier is not in the counts object
    yet, we set it to 0 first. Then we add 1.
 */

    for (i = 0; i < list.length; i++) {
        var tier = list[i].tier;

        // Checking "is it undefined" is how we know a tier is new. We cannot check "if it is falsy" because 0 is falsy and we would reset the count by accident.
        if (counts[tier] === undefined) {
            counts[tier] = 0;
        }

        counts[tier] = counts[tier] + 1;
    }

    return counts;
}

// console.log(customersByTier(customers));




/*
Turns an object into a JSON text.

The 2 means "put 2 spaces at the start of each line",
so the output is easy to read instead of one long line.
*/
function toJsonString(obj) {
    return JSON.stringify(obj, null, 2);
}

/*
Turns a JSON text back into an object.

If the text is broken, JSON.parse will throw an error.
We catch the error and return null so our program
does not stop.
*/
function fromJsonString(str) {
    try {
        return JSON.parse(str);
    } catch (err) {
        return null;
    }
}


// console.log(toJsonString({ id: "P001", name: "Mouse" }));
// console.log(toJsonString({ a: 1, b: undefined }));
// var back = fromJsonString('{"id":"P001","name":"Mouse"}');
// console.log(back);
// console.log(fromJsonString("not valid json"));

/*
JSON can only hold simple values: text, numbers, true/false,
null, arrays and objects. It cannot hold undefined or functions.

So JSON.stringify does this:

1. In an object, undefined is removed with its key.
   { a: 1, b: undefined } becomes { "a": 1 }

2. In an array, undefined becomes null.
   [1, undefined, 3] becomes [1, null, 3]

3. A function in an object is removed with its key.
   { a: 1, fn: function(){} } becomes { "a": 1 }

4. A function in an array becomes null.
   [1, function(){}, 3] becomes [1, null, 3]

5. If the whole thing is undefined or a function,
   the result is undefined, not text.
   JSON.stringify(undefined) becomes undefined
   JSON.stringify(function(){}) becomes undefined
*/