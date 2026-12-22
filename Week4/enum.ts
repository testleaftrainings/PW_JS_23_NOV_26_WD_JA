// ### **1. Object Reassignment**


const course = "Playwright" // string 

course = "Selenium" 

//While we declare an object using const it cna still be reassigned

const user = { name: "Sam" };

user.name="Ravi"

console.log(user);



//user = { name: "John" }; // Allowed – entire object is reassigned.

let  URLConstants =  {
    adminURL : "https://orgfarm-46a0182118-dev-ed.develop.my.salesforce.com/" // Use this URL to execute test without storage state
}

URLConstants =  {
    adminURL : "https://orgfarm-46a0182118-dev-ed.develop.my.salesforce.com/" // Use this URL to execute test without storage state
}
// ### **2. Enum Reassignment**


enum Status { Pass, Fail }
Status = { Pass: 1, Fail: 0 }; // Not allowed – Enum declaration cannot be reassigned.


// **Explain to learners:** An object variable declared with `let` can be reassigned to another object, whereas an enum is a fixed named set of constants and cannot be reassigned.