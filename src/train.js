// u har xil valuelardan iborat array qabul qilsin va

// array ichidagi SONLAR yigindisini hisoblab chiqqan javobni qaytarsin.

//  MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) return 45.

// const result = numbers.reduce((total, curValue, curIndex) => {
//     console.log(`${curIndex}: ${curValue}`);
//     return total + curValue;
// }, 0);

// function calculateSumOfNumbers(numbers) {
//   const result = numbers.reduce((total, curValue) => {
//     if (typeof curValue === "number") {
//       return total + curValue;
//     }
//     return total;
//   }, 0);

//   return result;
// }

// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 100]));

// u object qabul qilsin va arrayni object arrayga otkazib arrayni qaytarsin.
// MASALAN: objectToArray({a: 10, b: 20}) return [["a", 10], ["b", 20]].

// function objectToArray(obj) {
//   const result = [];

//   for (const key in obj) {
//     result.push([key, obj[key]]);
//   }

//   return result;
// }

// console.log(objectToArray({ a: 10, b: 20 }));

// //Q-TASK

// Shunday function yozing, u 2 ta parametrgga ega bolib birinchisi object,
//  ikkinchisi string. Agar string parametr objectni propertysi bolsa true bolmasa
//  false qaytarsin. MASALAN: hasProperty({name: "BMW", model: "M3"}, "model")
// return true; hasProperty({name: "BMW", model: "M3"}, "year") return false.

// @MITASK

function hasProperty(obj, key) {
  return Object.hasOwn(obj, key);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));
