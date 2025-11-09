// 1 masala

// function takror(arr) {
//   let son = 0;
//   let max = 0;
//   for (let i = 0; i < arr.length; i++) {
//     let sanash = 0;
//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] === arr[j]) sanash++;
//     }
//     if (sanash > max) {
//       max = sanash;
//       son = arr[i];
//     }
//   }
//   console.log(son , "soni",   max, " marta takror  kelgan");
// }
// takror([1, 2, 3, 4, 5, 5, 5, 5, 4, 3, 2, 1, 0]);

// 2 masala

// function juft(arr) {

//   let sanash = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) sanash++;
//   }
//   console.log("juft sonlarni soni " ,sanash);

// }
// juft([1,2,3,4,5,6])

// 3 masala

// function birmarta(arr) {
//   let natija = [];
//   for (let i = 0; i < arr.length; i++) {
//     let sanash = 0;
//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] === arr[j]) sanash++;
//     }
//       if (sanash === 1) {
//         natija.push(arr[i]);
//       }
//     }
//     console.log("1 marta takrorlangan", natija);
//   }

// birmarta([1,1, 2,2, 3, 4,4, 5,5, 6]);

// 4 masala

// function soz(str) {
//     let sozlar =str.split(" ")
//     sozlar.reverse()
//     return sozlar.join(" ")

// }
// let natija = soz ("lanati ertaga maktab ")
// console.log(natija);

// 5 masala

//  function son(str) {
//     return /^[0-9]+$/.test(str)
//  }
//  console.log(son("12346"));
//  console.log(son("a12345"));

// 6 masala

// function kop(arr) {
//   let natija = [];

//   for (let i = 0; i < arr.length; i++) {
//     let son = arr[i];
//     let count = 0;

//     for (let j = 0; j < son.length; j++) {
//       if (son[j] === "e") count++;
//     }
//     if (count >= 2) {
//       natija.push(son);
//     }
//   }
//   return natija;
// }
// console.log(kop(["tree", "one", "hello", "bee", "nine"]));

// 7 masala

// function alifbo(arr) {
//   let natija = [];
//   for (let i = 0; i < arr.length; i++) {
//     let soz = arr[i];
//     let tartib = true;

//     for (let j = 0; j < soz.length; j++) {
//       if (soz[j] > soz[j + 1]) {
//         tartib = false;
//         break;
//       }
//     }
//     if (tartib) {
//       natija.push(soz);
//     }
//   }

//   return natija;
// }
// console.log(alifbo(["abs", "abc", "sab", "has"]));

// 8 masala

// function toArray(num) {
//     return num.toString().split("").map(Number)
// }

// function toNumber( ...nums) {
//     return [Number(nums.join(""))]
// }

// console.log(toArray(235));
// console.log(toNumber(2, 3, 5));
// console.log(toArray(2025));
// console.log(toNumber(2, 0, 2, 5));

// 9 masala

// function qavc(arr) {
//   if (!Array.isArray(arr)) return 0;
//   let maxqavc = 0;
//   for (let el of arr) {
//     maxqavc = Math.max(maxqavc, qavc(el));
//   }
//   return maxqavc + 1;
// }

// console.log(qavc([[[]]]));

//  10 masala

// function raqamYigindi(num) {
//   let arr = num.toString().split("").map(Number);

//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }

//   return sum;
// }

// console.log(raqamYigindi(235));
// console.log(raqamYigindi(2025));
