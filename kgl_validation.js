 // kgl_validation.js
 
 //PartA.variable Declaration and Type checking

 1.Variables Declaration

 const companyName="Karibu Groceries LTD";
 let minimumTonnage=1000
 const isOperational=true
 let managerName;
 let closedBranches=null

 2.Type checking

 console.log("Data Types:");
 console.log("companyName:",typeof companyName); // String
 console.log("minimumTonnage:",typeof minimumTonnage); // Number
 console.log("isOperational:",type of isOperational); //boolean
 console.log("managerName:",typeof managerName); // underfined
 console.log("closedBranches:",typeof closedBranches); // object


 //3.comments

  /**companyName: const  -  companyName is fixed
   * minimumTonnage: let -  Tonnage requirements might be updated
   * isOperational: const - the current opperational status is fixed
   * managerName: let - will be assigned a value later
   * closedBraches: let - null  indicates no value currently,but might change.
  */


  partB. String Manipulation and validation
  // 4. Declare dealerNameInput

  let dealerNameInput="james BOND";

  // 5. Clean and format the name 
  // Remove leading/trailling whitespace

  let trimmedName= dealerNameInput.trim();

// convert to little case

let cleanDealerName=trimmedName
                               .toLowerCase()
                               .split('')
                               .map(Word=>Word.charAt(0).toUpperCase()+Word.slice(1))
                               .join('');


 // 6. Validation check
 
 let isValidName= cleanDealerName.length>=2 && cleanDealerName !="";
 console.log(isValidName ?"valid dealer name": "Invalid dealer name");


 PartC. Conditional Logic and Business Rules  

 // 7. Create variables

 let userRole='Sales Agent';
 let procurementTonnage=1500
 let produceType='Beans';
 let constInUgx='5000';

 // 8. Implement business rules

 if(userRole==='Sales Agent') {
  console.log("Error: Sales Agent are not allowed to record produce entries ");
 } else {
  // convert cost to number
  let costNumber=Number(constInUgx);

  // check individual rules
  let tonnageValid=procurementTonnage>=1000;
  let costValid=costNumber >=10000;

  // 9. Single boolean expression with AND operator

  let procurementValid=tonnageValid && costValid;
  console.log(procurementValid ? "Procurement record valid": "Procurement record invalid");}

 PartD. Arrays and Produce Management

 // 10. Create an array
 
 let kglProduce=['Beans','Grain Maize','Cow peas','G-nuts','Soybeans'];

 // 11. Array operations
// add new produce

kglProduce.push("Green Peas");

// remove first item

kglProduce.shift();

// check if "G-nuts" exists

let hasGNuts = kglProduce.includes("G-nuts");
console,log("Contains G-nuts:", hasGNuts);

// Log final array and it length

console.log("Final produce array:", kglProduce);
console.log("array length:", kglProduce.length);

// 12. Create second array and merge

let branch2Produce=['Maize','Beans'];
allProduce=kglProduce,contact(branch2Produce);
console.log("Merged array:",allProduce);
