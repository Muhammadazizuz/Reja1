//MITASK D

function tekshir(input1, input2){
    a = input1.split("").sort().join("");
    b= input2.split("").sort().join("");

    return a=== b;
}

console.log(tekshir("input", "niptu"));
console.log(tekshir("input", "input"));
console.log(tekshir("mitgroup", "gmtiprou"));
console.log(tekshir("hello", "1"));
console.log(tekshir("jjjjjj", "jjjjjjii"));

// //MITASK C
// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   qoldiq() {
//     const now = new Date();
//     const vaqt = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
//     console.log(`Hozir ${vaqt}da ${this.non}ta non, ${this.lagmon}ta lag'mon va ${this.cola}ta cola mavjud!`);
//   }

//   sotish(mahsulot, soni) {
//     this[mahsulot] -= soni;
//     console.log(`${soni}ta ${mahsulot} sotildi`);
//   }

//   qabul(mahsulot, soni) {
//     this[mahsulot] += soni;
//     console.log(`${soni}ta ${mahsulot} qabul qilindi`);
//   }
// }

// const shop = new Shop(4, 5, 2);
// shop.qoldiq();
// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// shop.qoldiq();
// shop.sotish("lagmon", 3);
// shop.qabul("cola", 40);
// shop.qoldiq();

// //MITASK B
// function sonsana(matn) {
//     let count = 0;
//     for (const i of matn){
//         if (i >= "0" && i <= "9"){
//             count++;        }
//     }
//     return count;
// }

// console.log(sonsana("Mana senga 1olam-olam gul12321"))
// console.log(sonsana("1248y12894128481728470127"))
// console.log(sonsana("bir1ikki2uh3to'rt4besh5olti6yetti7sakkiz8to'qqiz9"))
// //MITASK A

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

// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato qiling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yo q endi", // 60
// ];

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
// console.log("Pass here 0");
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

// async function maslahatBering(a, callback) {
//   if (typeof a !== "number") throw new Error("insert a number", null);
//   else if (a <= 20) return (null, list[0]);
//   else if (a > 20 && a <= 30) callback(null,list[1]);
//   else if (a > 30 && a <= 40) callback(null,list[2]);
//   else if (a > 40 && a <= 50) callback(null,list[3]);
//   else if (a > 50 && a <= 60) callback(null,list[4]);
//   else {        
//     // return list[5];

//     setInterval(function (){
//         callback(null, list[5])
//     }, 2000);
    
//   }
// }

// maslahatBering(99, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log(data);
//   }
// });