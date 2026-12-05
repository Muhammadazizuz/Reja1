// //MITASK 1

// function countLetter(char, word) {
//     let total = 0;

//     for (let i = 0;  i <word.length; i++){
//         if (word[i] === char) {
//             total ++;
//         }
//     }
//     return total;
// }

// console.log(countLetter("e", "engineer"));
// console.log(countLetter("f", "engineer"));
// console.log(countLetter("w", "wooowow"));
// console.log(countLetter("i", "indigo"));

console.log("Jack Ma maslahatlari");
const list = [
  "yahshi talaba boling", // 0-20
  "togri boshliq tanlang va koproq hato qiling", // 20-30
  "uzingizga ishlashingizni boshlang", // 30-40
  "siz kuchli bolgan narsalarni qiling", // 40-50
  "yoshlarga investitsiya qiling", // 50-60
  "endi dam oling, foydasi yo q endi", // 60
];

// async function maslahatBering(a, callback) {
//   if (typeof a !== "number") throw new Error("insert a number", null);
//   else if (a <= 20) return (null, list[0]);
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {        
    
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(list[5]);

//         }, 3000);
//     });
//     // return list[5];

//     // setTimeout(function (){
//     //     return list[5];
//     // }, 3000);
    
//   }
// }
console.log("Pass here 0");
// maslahatBering(99, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   console.log("javob:", data);
// });

// maslahatBering(25)
//     .then((data) => {
//     console.log("javob", data);
// })
//     .catch((err) => {
//     console.log("ERROR:", err)
// });



// console.log("Passed here 1 ")

// async function run(){
//     let javob = await maslahatBering(20);
//     console.log(javob);

//     javob = await maslahatBering(30);
//     console.log(javob);

//     javob = await maslahatBering(80);
//     console.log(javob);

//     javob = await maslahatBering(50);
//     console.log(javob);
// };

// run();

async function maslahatBering(a, callback) {
  if (typeof a !== "number") throw new Error("insert a number", null);
  else if (a <= 20) return (null, list[0]);
  else if (a > 20 && a <= 30) callback(null,list[1]);
  else if (a > 30 && a <= 40) callback(null,list[2]);
  else if (a > 40 && a <= 50) callback(null,list[3]);
  else if (a > 50 && a <= 60) callback(null,list[4]);
  else {        
    // return list[5];

    setInterval(function (){
        callback(null, list[5])
    }, 2000);
    
  }
}

maslahatBering(99, (err, data) => {
  if (err) console.log("ERROR:", err);
  else {
    console.log(data);
  }
});