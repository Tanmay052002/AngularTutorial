// let x = 201;
// // x = "Hello";
// console.log(typeof x);      // ?

// type userAge = string | number;
// let age : userAge = "Twenty-one";
// age = 21;

// type user = {
//     name: string;
//     age: number;
//     address: {
//         city : string
//     }
// }



type userType = [number, string, Date];
let user: userType = [101, "John", new Date()];

interface Person {
    name: string;
    age: number;
}

interface Employee {
    id: number;
    dept: string;
    age: number;
}

// Interaction
type PersonEmployee = Person & Employee;

let empOne: PersonEmployee = {
    id: 101,
    name: "John",
    dept: "Finance",
    age: 21
}