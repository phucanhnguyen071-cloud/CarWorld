/* =================================================================
   FILE: login.js
   CHỨC NĂNG: Xử lý đăng nhập cho trang login.html

   Đọc danh sách tài khoản trong localStorage (key "users"),
   do register.js đã lưu khi người dùng đăng ký.
   ================================================================= */


// ===== BƯỚC 1: TÌM FORM ĐĂNG NHẬP TRONG TRANG =====
// Trang có 2 form (ô tìm kiếm trên menu và form đăng nhập), nên không lấy form theo tên thẻ.
// Mình tìm ô username theo id rồi dùng .closest("form") để lấy đúng form bao quanh nó
var usernameInput = document.getElementById("username");
var passwordInput = document.getElementById("password");
var form = usernameInput.closest("form");
var rememberBox = document.getElementById("remember");   // ô tick "Ghi nhớ tôi"


// ===== BƯỚC 1.1: NẾU LẦN TRƯỚC CÓ TICK "GHI NHỚ TÔI" THÌ TỰ ĐIỀN USERNAME =====
var savedName = localStorage.getItem("rememberUser");
if (savedName !== null) {
    usernameInput.value = savedName;   // điền sẵn username
    rememberBox.checked = true;        // tick sẵn ô ghi nhớ
}


// ===== BƯỚC 2: VIẾT VIỆC CẦN LÀM KHI BẤM NÚT LOGIN =====
form.addEventListener("submit", function (event) {

    // Chặn form tải lại trang
    event.preventDefault();


    // ----- 2.1: Lấy dữ liệu người dùng đã nhập -----
    // .trim(): xóa khoảng trắng thừa ở đầu và cuối
    var name = usernameInput.value.trim();
    var password = passwordInput.value;


    // ----- 2.2: Kiểm tra không được bỏ trống -----
    if (name === "" || password === "") {
        alert("Vui lòng nhập đầy đủ username và mật khẩu!");
        return; // return: dừng lại, không chạy các dòng bên dưới
    }


    // ----- 2.3: Lấy danh sách tài khoản từ localStorage -----
    var data = localStorage.getItem("users");

    // Nếu chưa có ai đăng ký thì data là null
    if (data === null) {
        alert("Chưa có tài khoản nào, bạn hãy đăng ký trước nhé!");
        return;
    }

    // Đổi chuỗi JSON thành mảng
    var users = JSON.parse(data);


    // ----- 2.4: Tìm tài khoản khớp với thông tin đăng nhập -----
    // Cho phép nhập username HOẶC email, không phân biệt chữ hoa/thường
    var foundUser = null; // null = chưa tìm thấy

    // Vòng lặp for: đi qua từng tài khoản trong mảng
    for (var i = 0; i < users.length; i++) {
        var sameUsername = users[i].username.toLowerCase() === name.toLowerCase();
        var sameEmail = users[i].email.toLowerCase() === name.toLowerCase();

        if (sameUsername || sameEmail) {
            foundUser = users[i]; // nhớ lại tài khoản tìm được
            break;                // dừng vòng lặp vì đã tìm thấy
        }
    }


    // ----- 2.5: Kiểm tra kết quả -----
    // Không tìm thấy tài khoản
    if (foundUser === null) {
        alert("Tài khoản không tồn tại!");
        return;
    }

    // Tìm thấy nhưng sai mật khẩu
    if (foundUser.password !== password) {
        alert("Mật khẩu không đúng!");
        return;
    }


    // ----- 2.6: Đăng nhập thành công -----
    // Lưu người đang đăng nhập (không lưu mật khẩu)
    var currentUser = {
        username: foundUser.username,
        email: foundUser.email
    };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    // Ô "Ghi nhớ tôi": có tick thì nhớ username, không tick thì xóa username đã nhớ
    if (rememberBox.checked) {
        localStorage.setItem("rememberUser", foundUser.username);
    } else {
        localStorage.removeItem("rememberUser");
    }

    alert("Đăng nhập thành công! Xin chào " + foundUser.username);

    // Chuyển sang trang chủ
    window.location.href = "home.html";
});
