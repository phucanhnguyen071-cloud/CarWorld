/* =================================================================
   FILE: profile.js
   Trang thông tin cá nhân (profile.html):
     - Hiện thông tin tài khoản đang đăng nhập
     - Sửa email, giới tính, ngày sinh, số điện thoại, địa chỉ
     - Đổi mật khẩu
     - Hiện số xe đã lưu và số lịch hẹn sắp tới

   Dữ liệu tài khoản nằm trong localStorage:
     "users"        : danh sách tất cả tài khoản (có cả mật khẩu)
     "currentUser"  : người đang đăng nhập {username, email}
   LƯU Ý: lưu mật khẩu dạng chữ thường trong localStorage chỉ dùng được
   cho bài tập/demo, web thật phải có máy chủ và mã hóa mật khẩu.
   ================================================================= */

var loginBox = document.getElementById("login-required");
var content = document.getElementById("profile-content");

var currentUser = CarWorld.getCurrentUser();


// ===== HÀM PHỤ: đọc / ghi danh sách tài khoản =====
function loadUsers() {
    try {
        var list = JSON.parse(localStorage.getItem("users"));
        if (list === null) {
            return [];
        }
        return list;
    } catch (error) {
        return [];
    }
}

function saveUsers(list) {
    localStorage.setItem("users", JSON.stringify(list));
}

// Tìm vị trí của tài khoản đang đăng nhập trong danh sách (-1 nếu không thấy)
function findMyIndex(list) {
    for (var i = 0; i < list.length; i++) {
        if (list[i].username === currentUser.username) {
            return i;
        }
    }
    return -1;
}

// Hiện dòng thông báo dưới form. type là "ok" hoặc "error"
function showMessage(id, type, text) {
    var box = document.getElementById(id);
    box.className = "message " + type;
    box.textContent = text;
}


// ===== BƯỚC 1: CHƯA ĐĂNG NHẬP THÌ CHỈ HIỆN KHUNG "CẦN ĐĂNG NHẬP" =====
if (currentUser === null) {
    loginBox.classList.remove("d-none");
} else {
    content.classList.remove("d-none");
    showProfile();
    showSavedCars();
    showStats();
}


// ===== BƯỚC 2: ĐIỀN THÔNG TIN VÀO TRANG =====
function showProfile() {
    var users = loadUsers();
    var index = findMyIndex(users);
    var me = { username: currentUser.username, email: currentUser.email };

    if (index !== -1) {
        me = users[index];
    }

    // Cột trái
    document.getElementById("avatar").textContent = me.username.charAt(0);
    document.getElementById("show-username").textContent = me.username;
    document.getElementById("show-email").textContent = me.email;
    if (me.gender) {
        document.getElementById("show-gender").textContent = me.gender;
    } else {
        document.getElementById("show-gender").textContent = "Chưa chọn giới tính";
    }

    // Các ô trong form (tài khoản cũ chưa có thì để trống)
    document.getElementById("f-username").value = me.username;
    document.getElementById("f-email").value = me.email;
    document.getElementById("f-gender").value = me.gender || "";
    document.getElementById("f-birthday").value = me.birthday || "";
    document.getElementById("f-phone").value = me.phone || "";
    document.getElementById("f-address").value = me.address || "";

    // Không cho chọn ngày sinh ở tương lai
    var today = new Date();
    var month = ("0" + (today.getMonth() + 1)).slice(-2);
    var day = ("0" + today.getDate()).slice(-2);
    document.getElementById("f-birthday").max = today.getFullYear() + "-" + month + "-" + day;
}


// ===== BƯỚC 3: DANH SÁCH XE ĐÃ LƯU (cột trái) =====
function showSavedCars() {
    var ids = CarWorld.getGarage();
    var list = document.getElementById("saved-list");
    var html = "";

    for (var i = 0; i < ids.length; i++) {
        var car = CarWorld.findCar(ids[i]);
        if (car !== null) {
            html += "<li><span>" + CarWorld.escapeHTML(car.name) + "</span>" +
                '<span class="price">' + CarWorld.formatPrice(car.price) + "đ</span></li>";
        }
    }

    list.innerHTML = html;
    if (html === "") {
        document.getElementById("saved-empty").classList.remove("d-none");
    }
}


// ===== BƯỚC 4: SỐ XE ĐÃ LƯU VÀ SỐ LỊCH HẸN SẮP TỚI =====
function showStats() {
    document.getElementById("stat-cars").textContent = CarWorld.getGarage().length;

    // Lịch hẹn của mình mà ngày hẹn từ hôm nay trở đi
    var now = new Date();
    var todayText = now.getFullYear() + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
    var all = CarWorld.getAppointments();
    var count = 0;

    for (var i = 0; i < all.length; i++) {
        if (all[i].username === currentUser.username && all[i].date >= todayText) {
            count++;
        }
    }
    document.getElementById("stat-appts").textContent = count;
}


// ===== BƯỚC 5: LƯU THÔNG TIN CÁ NHÂN =====
document.getElementById("info-form").addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("f-email").value.trim();
    var gender = document.getElementById("f-gender").value;
    var birthday = document.getElementById("f-birthday").value;
    var phone = document.getElementById("f-phone").value.trim();
    var address = document.getElementById("f-address").value.trim();

    // Kiểm tra dữ liệu
    if (email === "" || email.indexOf("@") === -1) {
        showMessage("info-message", "error", "Email không hợp lệ!");
        return;
    }
    // Số điện thoại có thể để trống, nhưng nếu nhập thì phải 9-11 chữ số
    if (phone !== "" && !/^[0-9]{9,11}$/.test(phone)) {
        showMessage("info-message", "error", "Số điện thoại phải gồm 9-11 chữ số!");
        return;
    }

    var users = loadUsers();
    var index = findMyIndex(users);
    if (index === -1) {
        showMessage("info-message", "error", "Không tìm thấy tài khoản của bạn, hãy đăng nhập lại!");
        return;
    }

    // Email mới không được trùng với người khác
    for (var i = 0; i < users.length; i++) {
        if (i !== index && users[i].email.toLowerCase() === email.toLowerCase()) {
            showMessage("info-message", "error", "Email này đã có người dùng!");
            return;
        }
    }

    // Ghi thông tin mới vào tài khoản
    users[index].email = email;
    users[index].gender = gender;
    users[index].birthday = birthday;
    users[index].phone = phone;
    users[index].address = address;
    saveUsers(users);

    // Cập nhật luôn người đang đăng nhập (login.js chỉ lưu username và email)
    currentUser.email = email;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    showProfile();
    showMessage("info-message", "ok", "Đã lưu thông tin cá nhân!");
});


// ===== BƯỚC 6: ĐỔI MẬT KHẨU =====
document.getElementById("password-form").addEventListener("submit", function (event) {
    event.preventDefault();

    var oldPassword = document.getElementById("old-password").value;
    var newPassword = document.getElementById("new-password").value;
    var confirmPassword = document.getElementById("confirm-password").value;

    var users = loadUsers();
    var index = findMyIndex(users);

    if (index === -1) {
        showMessage("password-message", "error", "Không tìm thấy tài khoản của bạn, hãy đăng nhập lại!");
        return;
    }
    if (oldPassword === "" || newPassword === "" || confirmPassword === "") {
        showMessage("password-message", "error", "Vui lòng điền đủ 3 ô!");
        return;
    }
    if (oldPassword !== users[index].password) {
        showMessage("password-message", "error", "Mật khẩu hiện tại không đúng!");
        return;
    }
    if (newPassword.length < 6) {
        showMessage("password-message", "error", "Mật khẩu mới phải có ít nhất 6 ký tự!");
        return;
    }
    if (newPassword === oldPassword) {
        showMessage("password-message", "error", "Mật khẩu mới phải khác mật khẩu hiện tại!");
        return;
    }
    if (newPassword !== confirmPassword) {
        showMessage("password-message", "error", "Mật khẩu nhập lại không khớp!");
        return;
    }

    users[index].password = newPassword;
    saveUsers(users);

    document.getElementById("password-form").reset();
    showMessage("password-message", "ok", "Đổi mật khẩu thành công!");
});


// ===== BƯỚC 7: HIỆN / ẨN MẬT KHẨU =====
document.getElementById("show-password").addEventListener("change", function () {
    var type = "password";
    if (this.checked) {
        type = "text";
    }
    document.getElementById("old-password").type = type;
    document.getElementById("new-password").type = type;
    document.getElementById("confirm-password").type = type;
});


// ===== BƯỚC 8: NÚT ĐĂNG XUẤT =====
document.getElementById("btn-logout").addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    window.location.href = "home.html";
});
