// Destructuring : unpack the collection (Array / Object)
// - Array : Ordered Collection (by index)
// - Object : Unordered Collection

// const { use } = require("react");

// let friends = ["Monica", "Ross", "Rachel", "Chandler"]
// let [f1, , f3, f4] = friends;

// console.log(f3);

// let user = {
//     firstName: "John",
//     lastName: "Doe",
//     age: 23,
//     address: {
//         street: "201 Main Road",
//         city: "Pune"
//     },
//     friends: ["Monica", "Ross", "Rachel", "Chandler"]
// }

// let {
//     firstName: fn,
//     lastName,
//     age,
//     address: { street, city },
//     friends: [fr1, fr2, fr3, fr4]
// } = user;

// console.log(lastName);

// console.log(fn, city, street);

// let users = [
//     { email: "monica@test", age: 21 },
//     { email: "john@test", age: 22 },
//     { email: "rose@test", age: 23 }
// ]

// let [user1, user2, user3] = users;

// let { email: userOneEmail, age: userOneAge } = user1;
// let { email: userTwoEmail, age: userTwoAge } = user2;
// let { email: userThreeEmail, age: userThreeAge } = user3;

// console.log("User 1 : ", userOneEmail, userOneAge);

// let [
//     { email: user1Email, age: user1Age },
//     { email: user2Email, age: user2Age },
//     { email: user3Email, age: user3Age },
// ] = users




//#region  Promises
// Promises: PlaceHolder for asynchronously delivered value
function promiseBuilder(ms) {
    const promise = new Promise((resolve, reject) => {
        if (ms > 1000) {
            reject(new Error("Too Long Time Taken"))
        }
        else {
            setTimeout(() => { resolve({ message: "Success" }) }, 2000)
        }
    });
    return promise;
}

// Promise Consume
// - then...catch
// - async...await

// function promiseConsumer() {
//     console.log("START");
//     promiseBuilder(900)  // Asynchronous Code always Run after All Synchronous Code.
//         .then(response => {
//             console.log("Response :", response);
//             return response.message
//         })
//         .then((message) => {
//             console.log("Message : ", message);
//          })
//         .catch(err => console.error("Caught Error :", err));
//     console.log("END");
// }

// promiseConsumer();


async function promiseConsumer() {
    try {
        const response = await promiseBuilder(1500);
        console.log("Response :", response)
        const message = await response.message
        console.log("Message : ", message);
    } catch (err) {
        console.log("Error : ", err);
    }
}

promiseConsumer();

//#endregion