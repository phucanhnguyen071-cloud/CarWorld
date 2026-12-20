/* =================================================================
   FILE: theme.js
   Chế độ SÁNG / TỐI (trắng - đen) cho web.

   - File này được nạp ở trong <head> để đặt màu NGAY khi trang mở,
     nếu nạp ở cuối trang thì trang sẽ chớp trắng một cái trước khi tối.
   - Lựa chọn được nhớ trong localStorage (key "theme": "light" hoặc "dark").
   - Nút tròn (mặt trăng / mặt trời) được tạo bằng JS và gắn vào menu,
     nên không phải sửa menu của từng trang.
   ================================================================= */

// ===== BƯỚC 1: ĐỌC LỰA CHỌN ĐÃ LƯU VÀ ĐẶT MÀU NGAY =====
var theme = "light";
try {
    if (localStorage.getItem("theme") === "dark") {
        theme = "dark";
    }
} catch (error) {
    // localStorage bị chặn thì cứ dùng giao diện sáng
}

document.documentElement.setAttribute("data-bs-theme", theme);


// ===== BƯỚC 2: TẠO NÚT ĐỔI GIAO DIỆN TRÊN MENU (chạy khi trang đã tải xong) =====
document.addEventListener("DOMContentLoaded", function () {
    var searchForm = document.querySelector("nav form");
    if (searchForm === null) {
        return;
    }

    var button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    searchForm.parentNode.insertBefore(button, searchForm);

    // Cập nhật icon + chú thích cho đúng chế độ hiện tại
    function updateButton() {
        if (theme === "dark") {
            button.innerHTML = '<i class="bi bi-sun-fill"></i>';
            button.title = "Chuyển sang giao diện sáng";
        } else {
            button.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
            button.title = "Chuyển sang giao diện tối";
        }
    }
    updateButton();

    button.addEventListener("click", function () {
        if (theme === "dark") {
            theme = "light";
        } else {
            theme = "dark";
        }
        document.documentElement.setAttribute("data-bs-theme", theme);
        try {
            localStorage.setItem("theme", theme);
        } catch (error) {
            // không lưu được cũng không sao
        }
        updateButton();
    });
});
