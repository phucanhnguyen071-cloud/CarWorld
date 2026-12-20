// =====================================================================
// TRANG ĐĂNG KÝ (register.html)  —  Chức năng: ĐĂNG KÝ TÀI KHOẢN
// ---------------------------------------------------------------------
// ĐẦU VÀO : username, email, password từ form;
//           danh sách cũ trong localStorage["users"]
// ĐẦU RA  : - hợp lệ : thêm {email, password, username} vào "users",
//                      alert thành công, chuyển sang login.html
//           - sai    : alert báo lỗi cụ thể, ở lại trang
// =====================================================================

// BƯỚC 1: Nếu đã đăng nhập thì chuyển về ./index.html (giống login.js)
if (localStorage.getItem("currentUser")) {
  location.href = "./index.html";
}

let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // BƯỚC 2: Lấy username, email, password từ các ô input (id: username, email, password)
  // Lưu ý: username và email nên .trim(), password thì KHÔNG trim.
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;



  // BƯỚC 3: Kiểm tra dữ liệu hợp lệ, nếu sai thì alert thông báo và dừng (return):
  //  - username tối thiểu 6 ký tự
  //  - password tối thiểu 8 ký tự
  //  - password có chữ thường (regex /[a-z]/)
  //  - password có chữ hoa   (regex /[A-Z]/)
  //  - password có chữ số    (regex /[0-9]/)
  // Gợi ý: password.match(regex) trả về null nếu không khớp.
if (username.length < 6) {
    alert("Username must be at least 6 characters");
    return;
  }
  if (password.length < 8) {
    alert("Password must be at least 8 characters");
    return;
  }
  if (!password.match(/[a-z]/)) {
    alert("Password must contain a lowercase letter");
    return;
  }
  if (!password.match(/[A-Z]/)) {
    alert("Password must contain an uppercase letter");
    return;
  }
  if (!password.match(/[0-9]/)) {
    alert("Password must contain a number");
    return;
  }


  // BƯỚC 4: Lấy mảng users từ localStorage["users"] (chưa có thì dùng mảng rỗng [])
  // Gợi ý: JSON.parse(localStorage.getItem("users") || "[]")
  // Nếu email đã tồn tại trong mảng -> alert("Email already registered") và dừng.
  // Gợi ý: users.some((u) => u.email === email)
  let users = JSON.parse(localStorage.getItem("users") || "[]");
  if (users.some((u) => u.email === email)) {
    alert("Email already registered");
    return;
  }


  // BƯỚC 5: push { email, password, username } vào mảng,
  // lưu lại vào localStorage["users"] bằng JSON.stringify,
  // alert("User created successfully, please login")
  // rồi chuyển sang ./login.html
  users.push({ email, password, username });
  localStorage.setItem("users", JSON.stringify(users));

  alert("User created successfully, please login");
  location.href = "./login.html";
});
