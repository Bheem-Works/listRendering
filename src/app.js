let numbers = [10,20,30];
// add the numbers; 
let sumNumbers = numbers.reduce((acc,current) => acc + current);
console.log('sumNumbers',sumNumbers);
let addingNumbers = numbers.reduce((n)=> n + n);
console.log("addingNumbers",addingNumbers); // 60 should be the answers. 

// by using the loops; 

let numberStore = [10,20,30];
const total = 0; 

for (let i = 0; i <= numberStore.length; i++){
  total += numberStore[i];
};
console.log(total);
