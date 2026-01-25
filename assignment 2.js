// // Question 1: Discount Prices
const products = [
    { name: "Laptop", price: 50000 },
    { name: "Phone", price: 30000 },
    { name: "Tablet", price: 20000 }
];
let newPrices = products.map((prices) => {
    return {
        ...prices,
        price: prices.price - (prices.price * 10 / 100)
    }
});
console.log(newPrices);

// // Result:
// // [
// //   { name: 'Laptop', price: 45000 },
// //   { name: 'Phone', price: 27000 },
// //   { name: 'Tablet', price: 18000 }
// // ]

// // Question 2: Get Passed Students
function getPassedStudents(students) {
    let passed = students
        .filter(student => student.score >= 60)
        .map(student => student.name);
    return {
        passed: passed,
        count: length
    };
}
// // Test
// const students = [
// { name: "Rahul", score: 85 },
// { name: "Priya", score: 45 },
// { name: "Amit", score: 72 },
// { name: "Neha", score: 55 },
// { name: "Vikram", score: 90 }
// ];
// console.log(getPassedStudents(students));

// Question 3: Search by Email
function findUserByEmail(users, email) {
    let user = users.filter(user => user.email === email);
    return user || null;
    // }
    // // test
    // const users = [
    // { id: 1, name: "John", email: "john@example.com" },
    // { id: 2, name: "Sarah", email: "sarah@example.com" },
    // { id: 3, name: "Mike", email: "mike@example.com" }
    // ];
    // console.log(findUserByEmail(users, "sarah@example.com"));

    // result :
    // [
    //   {
    //     id: 2,
    //     name: 'Sarah',
    //     email: 'sarah@example.com'
    //   }
    // ]

    // //Question 4: Calculate Average Score
    function getAverageScore(students) {
        let total = students.reduce((sum, student) => {
            return sum + student.score;
        }, 0);
        return total / students.length
    }
    // //Test
    // const students = [
    // { name: "John", score: 85 },
    // { name: "Sarah", score: 92 },
    // { name: "Mike", score: 78 },
    // { name: "Emma", score: 95 }
    // ];
    // console.log(getAverageScore(students));

    // Question 5: Inventory Check
    function checkInventory(products) {
        let allInStock = products.every((product) => {
            product.inStock === true
        });
        let hasOutOfStock = products.some((product) => {
            product.inStock === false
        });
        return {
            allInStock,
            hasOutOfStock
        }
    }
    // // test
    // const products = [
    // { name: "Laptop", inStock: true },
    // { name: "Phone", inStock: true },
    // { name: "Tablet", inStock: false }
    // ];
    // console.log(checkInventory(products));

    // // Result :

    // // { allInStock: false, hasOutOfStock: false }

    // Question 6: Get All Product Names
    function getProductNames(products) {
        let ArrayOfProduct = products.map((product) => {
            return product.name
        });
        return ArrayOfProduct
    }
    // // Test
    // const products = [
    // { id: 1, name: "Laptop", price: 50000 },
    // { id: 2, name: "Phone", price: 30000 },
    // { id: 3, name: "Tablet", price: 20000 }
    // ];
    // console.log(getProductNames(products));

    // // result :
    //   [ 'Laptop', 'Phone', 'Tablet' ]

    //Question 7: Count Property Types
    function countProperties(obj) {
        let result = { total: Object.keys(obj).length, numbers: 0, strings: 0, booleans: 0 };
        for (let key in obj) {
            if (typeof obj[key] === 'number') result.numbers++;
            else if (typeof obj[key] === 'string') result.strings++;
            else if (typeof obj[key] === 'boolean') result.booleans++;
        }
        // return result;
        // }
        // // Test
        // const user = {
        // name: "John",
        // age: 25,
        // active: true,
        // city: "Mumbai",
        // score: 95
        // };
        // console.log(countProperties(user));

        // // Result :
        // // { total: 5, numbers: 2, strings: 2, booleans: 1 }

        // Question 8: Object to Array Converter
        function objectToArray(obj) {
            return Objcovertion = Object.entries(obj)
        }
        // // Test
        // const user = {
        // name: "John",
        // age: 25,
        // city: "Mumbai"
        // };
        // console.log(objectToArray(user));
        // // Result:
        // // [
        // //   [ 'name', 'John' ],
        // //   [ 'age', 25 ],
        // //   [ 'city', 'Mumbai' ]
        // // ]

        // Question 9: Safe Property Access
        function getUserCity(user) {
            return user?.address?.city || 'City not available'
        }
        //Test
        const user1 = {
            name: "John",
            address: {
                street: "123 Main St",
                city: "Mumbai"
            }
        };
        const user2 = {
            name: "Sarah",
            address: null
        };
        const user3 = {
            name: "Mike"
        };
        console.log(getUserCity(user1));
        console.log(getUserCity(user2));
        console.log(getUserCity(user3));

        // Question 10: User Profile with Defaults
        function createUser(name, age, role) {
            if (!age) {
                age = 18;
            }
            if (!role) {
                role = 'user'
            }
            return {
                name,
                age,
                role
            };
        }
        // //Test
        // console.log(createUser("John", 25, "admin"));
        // console.log(createUser("Sarah", 0, ""));
        // console.log(createUser("Mike"));

        // Question 11: Counter Factory
        function createCounter(count) {
            return {
                increase: () => ++count,
                decrement: () => --count,
                getCount: () => count
            }
        }
        // // Test
        // const counter = createCounter(3);
        // console.log(counter.increase());
        // console.log(counter.increase());     
        // console.log(counter.increase());
        // console.log(counter.decrement());
        // console.log(counter.getCount());

        // Question 12: Personalized Greeting
        function createGreeting(greeting) {
            return function (name) {
                return `${greeting}, ${name}!`;
            };
        }
        // // Test
        // const sayHello = createGreeting("Hello");
        // const sayHi = createGreeting("Hi");
        // console.log(sayHello("John"));
        // console.log(sayHi("Priya"));

        // Question 13:
        function createPriceCalculator(basePrice) {
            let price = basePrice;
            return {
                addTax(percent) {
                    price += price * (percent / 100);
                    return this;
                },

                addDiscount(percent) {
                    price -= price * (percent / 100);
                    return this;
                },

                getPrice() {
                    return price;
                }
            }
        }
        // //Test
        // const calculator = createPriceCalculator(1000)
        //                      .addTax(18)
        //                      .addDiscount(10);
        // console.log(calculator.getPrice());

        // Question 14: Shopping Cart
        let cart = {
            items: [],
            customerName: 'Guest',

            addItem(name, price, quantity) {
                this.items.push({ name, price, quantity });
            },

            removeItem(name) {
                this.items = this.items.filter(item => item.name !== name);
            },

            getTotal() {
                return this.items.reduce((total, item) => {
                    return total + item.price * item.quantity;
                }, 0);
            },

            checkout() {
                const total = this.getTotal();
                console.log(`Customer ${this.customerName}: Total amount ₹${total}`);
            }
        };

        // // Test
        // cart.customerName = "John";
        // cart.addItem("Laptop", 50000, 1);
        // cart.addItem("Mouse", 500, 2);

        // console.log("Total:", cart.getTotal());
        // cart.checkout();


        // Question 15: What is the Output?
        user.greet() output: `Hello, I'm John`
        user.greetArrow() output: `Hello, I'm undefined`
        First forEach output(line 1):undefined likes reading 
        First forEach output(line 2):undefined likes coding
        Second forEach output(line 1):John loves reading
        Second forEach output(line 2):john loves coding


        Why is the output different between regular function and arrow function in forEach ?

            Answer :
            regular functions have there own this, but arrow functions search from outer.
