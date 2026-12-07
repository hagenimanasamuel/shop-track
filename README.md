# 1. Why this order? 

The scripts are loaded in this order because some files depend on variables and functions defined in earlier files. For example, data.js contains the products, customers and orders that the other files use. The helper, inventory, customer and order functions must also be available before the application code in app.js uses them. Loading the files in the correct order prevents errors caused by trying to use something before it has been defined.

# 2. Comparison between == and ===

== checks if two values are equal but it changes their type first if they are different, while === checks both the value and the type and does not change anything. Most people just use === all the time because == can give you weird results that look wrong. For example "" == 0 gives true because the empty string gets turned into the number 0, but "" === 0 gives false which is what you would expect. Same thing with "0" == false which is also true, and that surprises a lot of people. So the safe habit is to just use === unless you really know why you need ==.

# 3. When should a function throw and when should it return null?

A function should return null when it cannot find something that was requested, but this situation is expected and does not necessarily mean something went wrong. For example, findById() can return null when a product with the given ID does not exist. On the other hand, a function should throw an error when an operation cannot be completed because the input or requested action is invalid. In ShopTrack, createOrder() should throw an error when a product does not exist or when there is not enough stock to complete the order.
