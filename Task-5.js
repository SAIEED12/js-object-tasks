/* Loop through an object and print the key-value pairs with their types

Output:
key: name | type:  string
key: age | type:  number
key: city | type:  string
key: isStudent | type:  boolean */

let myObject = {
name: 'John Doe',
age: 25,
city: 'Example City',
isStudent: true
};

const keys = Object.keys(myObject)
for(const key of keys){
    console.log("key:", key, "|", typeof(myObject[key]));
}