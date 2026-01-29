let usename = prompt("Tên người dùng");
let role = prompt("admin / student / guest");
let account = prompt("số dư tài khoản hoặc để rỗng");
let libary = prompt("Nhập true nếu đang hoạt động hoặc nhập khác để coi như bị khóa");
let deadline = prompt("0 đúng hạn hoặc đã quá hạn 5 ngày");
let money;
isActive = false



if(role == "admin") {
    console.log("Chào Admin, bạn có toàn quyền hệ thống");
}
else if(student) {
    console.log("Chào sinh viên, bạn có thể mượn sách");
}
else if(guest) {
    console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
}
else {
    console.log("Lỗi: Vai trò không hợp lệ");
}
if ((role == "adimin" || role == "student") && (account > 0 && Boolean (libary) == true)) {
    console.log("ĐƯỚC PHÉP MƯỢN SÁCH");
    isActive = true
}
else {
    console.log("KHÔNG ĐƯỢC MƯỢN SÁCH")
    isActive = false
}
if(deadline <=0) {
    console.log("Cảm ơn bạn đã trả sách đúng hạn");
}
else if(1<= deadline >=5) {
    console.log("Phạt 5.000đ/ngày");
    money = deadline*5
}
else if(6<= deadline >=10) {
    console.log("Phạt 10.000đ/ngày");
    money = deadline*10
}
else {
    console.log("PHẠT 200.000đ cố định");
    console.log("TÀI KHOẢN BỊ KHÓA");
    money = 200
}
console.log(`
    -----HỆ THỐNG MƯỢN TRẢ-----
    Người dùng: ${usename}
    Quyền hạn: ${role}
    Kết quả mượn sách: ${(isActive = true)? "ĐƯỚC PHÉP MƯỢN SÁCH" : "KHÔNG ĐƯỢC PHÉP MƯỢN SÁCH"}
    Tình trạng trả sách: quá hạn ${deadline}
    Tiền phạt: ${money}000 VNĐ
    `)

