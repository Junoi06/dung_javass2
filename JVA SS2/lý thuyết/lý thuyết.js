let isActive = "true"; // string

let íActive_v2 = "true"; //boolean

console.log(typeof isActive);
console.log(typeof isActive_v2);

let check = 5 == "5";
let check_v2 = 5 === "5";
let check_v3 = 5 != 4;

console.log(check);
console.log(check_v2);
console.log(check_v3);

//Câu điều kiện if eles
let name = 20;
if(name > 25) {
    console.log(`tôi đã đủ tuổi đi làm`);
}
else if(age < 30) {
    console.log(`Tôi đã đủ tuổi lấy vợ`);
}
else {
    console.log(`tôi chưa đủ tuổi`);
}

//Toán tắt 3 ngôi
let city = age > 25 ? "hà nội" : "hà nam"

//toán tử logic 
let diem = 9;
let tuoi = 20;

if (diem > 9 && tuoi > 18 && tue) {
    console.log(`Tôi đã đỗ đại học`);
}
else{
    console.log(`Tôi đã trượt`);
}

let day = 1;
switch (day) {
    case 1:
        console.log("hôm nay là thứ 2");
        break
    case 2:
        console.log("Hôm nay là thứ 3");
        break
    default:
        console.log("hôm nay là thứ 7");
}