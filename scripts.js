// import { pi } from "./modulee.js";
// console.log(pi)

// this

function testThis() {
    return this;
}
console.log(testThis);

// closure dave gray youtube invoke a function خودش کال‌کنه بدون نوشتن 

const credit = num => {
    let x = num;
    console.log(x);
    const result = () => {
        const l = x > 1 ? console.log(`Crrdit is = ${x -= 1 }`) : console.log('Declined');
    };
    return result;
};
const r = credit(3);
console.log(r);
r();
r();
r();

function outer() {
    let name = "Ali";
    function inner() {
        console.log(name);
    }
    return inner;
}
const fn = outer();
fn();

// گرفتن دیتا و کار روی حلقه ها
async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
        console.log(response.status);
        if (!response.status) {
            throw new Error(`Error  ${response.status} `);
        }
        const users = await response.json();

        const filteredUsers = users
            .filter(user => user.website.includes("t"))
            .map(user => user.name);
        // console.log(filteredUsers)

        // users.filter(user => console.log(user.name));

        // console.log(users);
        // console.log(users);
    } catch (error) {
        console.log(error.message);
    }
}

getUsers();

let a = 10;
const b = 11;
const c = ["a", 45, "test"];
const obj = { name: "sara", age: 28, faveColor: "blue" };
const sumi = (a, b) => a * b;

function gete(prob) {
    const { name, age } = prob;
    console.log(faveColor);
}

// learn from pedro
let age = 6;
const name = age > 10 && "pedro";
console.log(name);

// spread operator
const newC = [...c, "gozzila"];
newC.push("ali");
console.log(c);
console.log(newC);

const newObj = { ...obj, fName: "alian" };
console.log(newObj);

// console.log(sumi(a, b));
// console.log(c[1].toString().split("").reverse().join().replace(",", ""));
// console.log(obj.name)
// gete(obj)

const hello = true;
const con = hello ? "1" : "2";
console.log(con);
