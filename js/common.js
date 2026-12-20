/* =================================================================
   FILE: common.js
   CODE DÙNG CHUNG cho các trang CarWorld.

   Gồm:
     1. Hàm tiện ích      : định dạng giá, chống lỗi chữ đặc biệt...
     2. Garage            : lưu / bỏ lưu xe (localStorage)
     3. Lịch hẹn          : đọc / ghi danh sách lịch hẹn (localStorage)
     4. Menu              : ẩn Login/Register khi đã đăng nhập, số xe trên chữ Garage, ô tìm kiếm
     5. Thẻ xe            : vẽ thẻ xe + nút Save to Garage + cửa sổ chi tiết xe

   Toàn bộ code nằm trong 1 hàm tự chạy (function () { ... })() để tên biến
   không đụng với biến trong login.js, register.js...
   Các hàm trang khác cần dùng được gắn vào CarWorld (vd: CarWorld.getGarage()).

   Thứ tự nạp trong mỗi trang:  cars.js  ->  common.js  ->  file js riêng của trang
   ================================================================= */

(function () {

    // Trang login / register không nạp cars.js nên tạo sẵn đối tượng rỗng cho chắc
    var CarWorld = window.CarWorld || {};
    CarWorld.cars = CarWorld.cars || [];
    window.CarWorld = CarWorld;


    // true  = phải đăng nhập mới được lưu xe và đặt lịch hẹn
    // false = ai cũng dùng được (dữ liệu lưu chung cho "guest")
    var REQUIRE_LOGIN = true;


    /* ==========================================================
       PHẦN 1: HÀM TIỆN ÍCH
       ========================================================== */

    // 3524860800 -> "3.524.860.800"
    function formatPrice(number) {
        return String(number).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    // Đổi các ký tự đặc biệt (< > & ") thành dạng an toàn trước khi chèn vào HTML.
    // Bắt buộc dùng với chữ do người dùng nhập (tên, ghi chú...)
    function escapeHTML(text) {
        return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    // Đọc 1 mục trong localStorage và đổi từ chuỗi JSON thành mảng/đối tượng.
    // Nếu chưa có hoặc dữ liệu hỏng thì trả về giá trị mặc định (fallback)
    function readJSON(key, fallback) {
        try {
            var data = localStorage.getItem(key);
            if (data === null) {
                return fallback;
            }
            return JSON.parse(data);
        } catch (error) {
            return fallback;
        }
    }

    // Tìm xe theo id, không thấy thì trả về null
    function findCar(id) {
        for (var i = 0; i < CarWorld.cars.length; i++) {
            if (CarWorld.cars[i].id === id) {
                return CarWorld.cars[i];
            }
        }
        return null;
    }


    /* ==========================================================
       PHẦN 2: NGƯỜI DÙNG VÀ GARAGE
       login.js đã lưu người đang đăng nhập ở key "currentUser".
       Garage của mỗi người lưu riêng ở key "garage_<username>".
       ========================================================== */

    function getCurrentUser() {
        return readJSON("currentUser", null);
    }

    // Tên dùng để đặt tên cho dữ liệu của người này.
    // Trả về null nếu cần đăng nhập mà chưa đăng nhập
    function getUserKey() {
        var user = getCurrentUser();
        if (user !== null) {
            return user.username;
        }
        if (REQUIRE_LOGIN) {
            return null;
        }
        return "guest";
    }

    // Chưa đăng nhập thì hỏi có muốn chuyển sang trang login không
    function ensureLogin() {
        if (getUserKey() !== null) {
            return true;
        }
        if (confirm("Bạn cần đăng nhập để lưu xe vào Garage và đặt lịch hẹn.\nĐến trang đăng nhập ngay?")) {
            window.location.href = "login.html";
        }
        return false;
    }

    // Danh sách id xe đang lưu trong Garage, ví dụ ["audi-a6", "suzuki-swift"]
    function getGarage() {
        var key = getUserKey();
        if (key === null) {
            return [];
        }
        return readJSON("garage_" + key, []);
    }

    function saveGarage(list) {
        localStorage.setItem("garage_" + getUserKey(), JSON.stringify(list));
    }

    function isSaved(id) {
        return getGarage().indexOf(id) !== -1;
    }

    // Bỏ 1 xe khỏi Garage
    function removeFromGarage(id) {
        var list = getGarage();
        var index = list.indexOf(id);
        if (index !== -1) {
            list.splice(index, 1);
            saveGarage(list);
        }
        refreshSaveButtons();
    }

    // Bấm nút Save: chưa lưu thì lưu, đã lưu thì bỏ lưu
    function toggleGarage(id) {
        if (!ensureLogin()) {
            return;
        }

        var car = findCar(id);
        var list = getGarage();
        var index = list.indexOf(id);

        if (index === -1) {
            list.push(id);
            saveGarage(list);
            showToast("Đã lưu <b>" + escapeHTML(car.name) + "</b> vào Garage.");
        } else {
            list.splice(index, 1);
            saveGarage(list);
            showToast("Đã bỏ <b>" + escapeHTML(car.name) + "</b> khỏi Garage.");
        }

        refreshSaveButtons();
    }


    /* ==========================================================
       PHẦN 3: LỊCH HẸN
       Lưu chung cho mọi người ở key "appointments" để biết khung giờ nào
       đã kín. Mỗi lịch hẹn có trường username cho biết của ai.
       ========================================================== */

    function getAppointments() {
        return readJSON("appointments", []);
    }

    function saveAppointments(list) {
        localStorage.setItem("appointments", JSON.stringify(list));
    }


    /* ==========================================================
       PHẦN 4: THÔNG BÁO NHỎ Ở GÓC MÀN HÌNH (toast)
       ========================================================== */
    var toastTimer = null;

    function showToast(messageHTML) {
        var toast = document.getElementById("cw-toast");

        if (toast === null) {
            toast = document.createElement("div");
            toast.id = "cw-toast";
            toast.className = "cw-toast";
            document.body.appendChild(toast);
        }

        toast.innerHTML = "<span>" + messageHTML + "</span>" +
            '<a href="garage.html">Xem Garage</a>';
        toast.classList.add("show");

        // Tự ẩn sau 2.5 giây (bấm liên tiếp thì tính lại từ đầu)
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2500);
    }


    /* ==========================================================
       PHẦN 5: THANH MENU
       ========================================================== */

    // Hiện số xe đang lưu bên cạnh chữ Garage trên menu
    function updateGarageBadge() {
        var link = document.querySelector('.navbar a.nav-link[href="garage.html"]');
        if (link === null) {
            return;
        }

        var badge = link.querySelector(".garage-badge");
        var count = getGarage().length;

        if (count === 0) {
            if (badge !== null) {
                badge.remove();
            }
            return;
        }

        if (badge === null) {
            badge = document.createElement("span");
            badge.className = "garage-badge badge rounded-pill ms-1";
            badge.style.backgroundColor = "#1e4fd8";
            link.appendChild(badge);
        }
        badge.textContent = count;
    }

    function setupNavbar() {
        var user = getCurrentUser();
        var loginLink = document.querySelector('.navbar a.nav-link[href="login.html"]');
        var registerLink = document.querySelector('.navbar a.nav-link[href="register.html"]');

        // Đã đăng nhập: ẩn Login (nút Đăng xuất nằm trong trang Profile)
        if (user !== null && loginLink !== null) {
            loginLink.style.display = "none";
        }
        if (user !== null && registerLink !== null) {
            registerLink.style.display = "none";
        }

        updateGarageBadge();

        // Ô tìm kiếm: gõ từ khóa rồi chuyển sang trang Models để lọc xe
        var searchForm = document.querySelector(".navbar form");
        if (searchForm !== null) {
            var searchInput = searchForm.querySelector('input[type="search"]');

            searchForm.addEventListener("submit", function (event) {
                event.preventDefault();
                var keyword = searchInput.value.trim();
                if (keyword === "") {
                    window.location.href = "models.html";
                } else {
                    window.location.href = "models.html?q=" + encodeURIComponent(keyword);
                }
            });
        }
    }


    /* ==========================================================
       PHẦN 6: THẺ XE (dùng cho Home và Models)
       ========================================================== */

    // Tạo đoạn HTML của 1 thẻ xe
    function carCardHTML(car) {
        return '<div class="card-collection">' +
            '<img src="../images/' + car.image + '"' + ' onerror="this.onerror=null;this.src=\'../images/placeholder.svg\'" alt="' + escapeHTML(car.name) + '">' +
            '<h3 class="name">' + escapeHTML(car.name) + '</h3>' +
            '<h3 class="money">' + formatPrice(car.price) + ' VNĐ</h3>' +
            '<h4></h4>' +
            '<div><i class="bi bi-speedometer2"></i><span>' + car.km + ' Kilometers</span></div>' +
            '<div><i class="bi bi-gear"></i><span>' + escapeHTML(car.gearbox) + '</span></div>' +
            '<div><i class="bi bi-fuel-pump"></i><span>' + escapeHTML(car.fuel) + '</span></div>' +
            '<h4></h4>' +
            '<div class="d">' +
            '<button class="btn btn-secondary" type="button" data-action="details" data-id="' + car.id + '">Product details</button>' +
            '<button class="btn btn-secondary" type="button" data-action="save" data-id="' + car.id + '"></button>' +
            '</div>' +
            '</div>';
    }

    // Vẽ danh sách thẻ xe vào 1 khung (container)
    function renderCars(container, cars) {
        var html = "";
        for (var i = 0; i < cars.length; i++) {
            html += carCardHTML(cars[i]);
        }
        container.innerHTML = html;
        refreshSaveButtons();
    }

    // Cập nhật chữ trên MỌI nút Save (Save to Garage / Saved) cho đúng trạng thái,
    // đồng thời cập nhật số xe trên menu
    function refreshSaveButtons() {
        var buttons = document.querySelectorAll('[data-action="save"]');

        for (var i = 0; i < buttons.length; i++) {
            var saved = isSaved(buttons[i].getAttribute("data-id"));

            if (saved) {
                buttons[i].innerHTML = '<i class="bi bi-heart-fill"></i> Saved';
            } else {
                buttons[i].innerHTML = '<i class="bi bi-heart"></i> Save to Garage';
            }
            buttons[i].classList.toggle("saved", saved);
        }

        updateGarageBadge();
    }


    /* ==========================================================
       PHẦN 7: CỬA SỔ CHI TIẾT XE (Bootstrap modal)
       ========================================================== */
    function showDetails(id) {
        var car = findCar(id);
        if (car === null) {
            return;
        }

        // Nếu Bootstrap JS không tải được (mất mạng) thì hiện tạm bằng alert
        if (typeof bootstrap === "undefined") {
            alert(car.name + "\nGiá: " + formatPrice(car.price) + " VNĐ\nĐã đi: " + car.km +
                " km\nHộp số: " + car.gearbox + "\nNhiên liệu: " + car.fuel);
            return;
        }

        // Tạo khung modal 1 lần, các lần sau dùng lại
        var modal = document.getElementById("car-modal");
        if (modal === null) {
            modal = document.createElement("div");
            modal.id = "car-modal";
            modal.className = "modal fade";
            modal.tabIndex = -1;
            modal.innerHTML =
                '<div class="modal-dialog modal-lg modal-dialog-centered">' +
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h5 class="modal-title" id="car-modal-title"></h5>' +
                '<button type="button" class="btn-close" data-bs-dismiss="modal"></button>' +
                '</div>' +
                '<div class="modal-body" id="car-modal-body"></div>' +
                '</div></div>';
            document.body.appendChild(modal);
        }

        document.getElementById("car-modal-title").textContent = car.name;
        document.getElementById("car-modal-body").innerHTML =
            '<div class="row g-3 align-items-center">' +
            '<div class="col-md-6"><img class="car-detail-img" src="../images/' + car.image + '"' + ' onerror="this.onerror=null;this.src=\'../images/placeholder.svg\'" alt="' + escapeHTML(car.name) + '"></div>' +
            '<div class="col-md-6">' +
            '<div class="car-detail-price">' + formatPrice(car.price) + ' VNĐ</div>' +
            '<ul class="car-specs">' +
            '<li><i class="bi bi-building"></i> Hãng xe: <b>' + escapeHTML(car.brand) + '</b></li>' +
            '<li><i class="bi bi-speedometer2"></i> Đã đi: <b>' + car.km + ' km</b></li>' +
            '<li><i class="bi bi-gear"></i> Hộp số: <b>' + escapeHTML(car.gearbox) + '</b></li>' +
            '<li><i class="bi bi-fuel-pump"></i> Nhiên liệu: <b>' + escapeHTML(car.fuel) + '</b></li>' +
            '</ul>' +
            '<div class="d-flex gap-2 flex-wrap">' +
            '<button type="button" class="btn btn-primary" data-action="save" data-id="' + car.id + '"></button>' +
            '<a class="btn btn-outline-primary" href="garage.html">Mở Garage</a>' +
            '</div>' +
            '</div></div>';

        refreshSaveButtons();
        bootstrap.Modal.getOrCreateInstance(modal).show();
    }


    /* ==========================================================
       PHẦN 8: BẮT SỰ KIỆN BẤM NÚT
       Thẻ xe được vẽ bằng JS nên không gắn sự kiện riêng cho từng nút được.
       Cách làm: lắng nghe click trên cả trang, xem nút nào được bấm
       qua thuộc tính data-action.
       ========================================================== */
    document.addEventListener("click", function (event) {
        var button = event.target.closest("[data-action]");
        if (button === null) {
            return;
        }

        var action = button.getAttribute("data-action");
        var id = button.getAttribute("data-id");

        if (action === "save") {
            toggleGarage(id);
        } else if (action === "details") {
            showDetails(id);
        }
    });


    /* ==========================================================
       PHẦN 9: CHO CÁC TRANG KHÁC DÙNG
       ========================================================== */
    CarWorld.formatPrice = formatPrice;
    CarWorld.escapeHTML = escapeHTML;
    CarWorld.findCar = findCar;
    CarWorld.getCurrentUser = getCurrentUser;
    CarWorld.getUserKey = getUserKey;
    CarWorld.getGarage = getGarage;
    CarWorld.removeFromGarage = removeFromGarage;
    CarWorld.getAppointments = getAppointments;
    CarWorld.saveAppointments = saveAppointments;
    CarWorld.renderCars = renderCars;
    CarWorld.updateGarageBadge = updateGarageBadge;

    // Chạy ngay khi trang tải xong (script nằm cuối <body> nên menu đã có sẵn)
    setupNavbar();

})();
