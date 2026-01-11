
// Step 1: Create array of 100 users
let users = [];

for (let i = 1; i <= 100; i++) {
  users.push({
    age: Math.floor(Math.random() * 60) + 1, // Age between 1–60
    fullName: "User " + i,
    country: "India"
  });
}

// Step 2: Filter adults (age >= 18)
let adults = [];

for (let i = 0; i < users.length; i++) {
  if (users[i].age >= 18) {
    adults.push(users[i]);
  }
}

// Output result
console.log("All Users:", users);
console.log("Adult Users:", adults);