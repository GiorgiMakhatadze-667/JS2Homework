//ნომერი1

let number = -8.7

console.log(Math.abs(number));
console.log(Math.round(number));
console.log(Math.floor(number));
console.log(Math.ceil(number));



let num1 = 4;
let num2 = 2;

let power = Math.pow(num1, num2);
console.log(power);

console.log(Math.sqrt(power));




//ნომერი2

let RNum = Math.floor(Math.random() * 20) + 1;

console.log(RNum);

if(RNum>10){
    console.log("რიცხვი დიდია")
}else if(RNum==10){
    console.log("რიცხვი 10-ს უდრის")
}else if(RNum<10){
    console.log("რიცხვი პატარაა")
}
//ან
//if(RNum>10){
//console.log("რიცხვი დიდია")
//}else{
//    console.log("რიცხვი პატარაა ან ტოლია 10-ის")
//}



//ნომერი3

let str1 = "45";
let str2 = "18.75";
let str3 = "hello";

let IntNum = parseInt(str1);
let FNum = parseFloat(str2);

console.log(IntNum);
console.log(FNum);

console.log(isNaN(str3));

console.log(isFinite(100));

console.log(isFinite(Infinity));




//ნომერი4

let text = " JavaScript is interesting ";

console.log(text.length);

console.log(text.toUpperCase());
console.log(text.toLowerCase());

console.log(text.trim());

//ცალკე მაგალითი
//let textX = " JavaScript is Super "
// console.log(textX.trimLeft());
// console.log(textX.trimRight());

console.log(text.includes("JavaScript"));
console.log(text.search("interesting"));



//ნომერი5

let sentence = "I love learning JavaScript";

console.log(sentence.slice(2, 6));

console.log(sentence.substring(16, 26));

console.log(sentence.replace("love", "enjoy"));

let NewS = sentence.concat(" every day");
console.log(NewS)



//ნომერი6

let Rname = " giorgi "
let NRname = Rname.trim()
console.log(NRname.toUpperCase())
console.log(NRname.length)


let surname = "beridze"

let FullName = NRname.concat(" ", surname)

console.log(FullName)



//ნომერი7

let price = 49.90

price = parseFloat(price);

let roundedPrice = Math.round(price);

let discount = Math.floor(Math.random() * 30) + 1;

let finalPrice = Math.round(price - (price*discount / 100));

console.log("საწყისი ფასი", price);
console.log("ფასდაკლება", discount + "%");
console.log("საბოლოო ფასი", finalPrice);