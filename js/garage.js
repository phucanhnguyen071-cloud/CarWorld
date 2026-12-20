/* =================================================================
   FILE: garage.js
   Trang Garage (garage.html) gồm 2 chức năng:

     1. XE ĐÃ LƯU     : xem các xe đã bấm "Save to Garage", tick chọn xe, xóa xe
     2. ĐẶT LỊCH HẸN  : chọn ngày + giờ để đến showroom xem xe / lái thử / mua xe,
                        xem, chỉnh sửa (đổi ngày giờ khi bận) và hủy các lịch hẹn đã đặt

   Dữ liệu lưu trong localStorage (xem thêm common.js):
     "garage_<username>" : mảng id xe đã lưu của từng người
     "appointments"      : mảng tất cả lịch hẹn của mọi người
   ================================================================= */


// ===== CẤU HÌNH GIỜ LÀM VIỆC (muốn đổi giờ mở cửa thì sửa ở đây) =====
var OPEN_HOUR = 7;          // mở cửa lúc 07:00
var CLOSE_HOUR = 21;        // đóng cửa lúc 21:00
var SLOT_MINUTES = 30;      // mỗi lịch hẹn cách nhau 30 phút
var MAX_PER_SLOT = 3;       // 1 khung giờ nhận tối đa 3 lịch hẹn (của tất cả khách)
var MAX_DAYS_AHEAD = 60;    // chỉ cho đặt trước tối đa 60 ngày

var WEEKDAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];


// ===== BƯỚC 1: TÌM CÁC PHẦN TỬ TRONG TRANG THEO id =====
var loginRequired = document.getElementById("login-required");
var garageContent = document.getElementById("garage-content");

var garageCount = document.getElementById("garage-count");
var garageEmpty = document.getElementById("garage-empty");
var garageTableWrap = document.getElementById("garage-table-wrap");
var garageBody = document.getElementById("garage-body");
var pickAll = document.getElementById("pick-all");
var garageSummary = document.getElementById("garage-summary");
var selectedCount = document.getElementById("selected-count");
var selectedTotal = document.getElementById("selected-total");

var bookingForm = document.getElementById("booking-form");
var chosenCars = document.getElementById("chosen-cars");
var purposeSelect = document.getElementById("purpose");
var dateInput = document.getElementById("appt-date");
var timeSelect = document.getElementById("appt-time");
var nameInput = document.getElementById("appt-name");
var phoneInput = document.getElementById("appt-phone");
var noteInput = document.getElementById("appt-note");
var bookingMessage = document.getElementById("booking-message");

var appointmentList = document.getElementById("appointment-list");

// Các phần tử dùng cho chế độ chỉnh sửa lịch hẹn
var bookingTitle = document.getElementById("booking-title");
var bookingSubmit = document.getElementById("booking-submit");
var cancelEditButton = document.getElementById("cancel-edit");
var editBanner = document.getElementById("edit-banner");


// ===== BƯỚC 2: CÁC HÀM NHỎ HỖ TRỢ =====

// 5 -> "05" (để ghi ngày giờ cho đẹp)
function pad2(number) {
    if (number < 10) {
        return "0" + number;
    }
    return String(number);
}

// Đối tượng Date -> "2026-12-06" (định dạng của ô chọn ngày)
function toDateString(date) {
    return date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
}

// "2026-12-06" -> "Chủ nhật, 06/12/2026"
function showDate(dateString) {
    var parts = dateString.split("-");
    var date = new Date(parts[0], parts[1] - 1, parts[2]);
    return WEEKDAYS[date.getDay()] + ", " + parts[2] + "/" + parts[1] + "/" + parts[0];
}

// Khung giờ (ngày + giờ) này đã trôi qua chưa?
function isPast(dateString, timeString) {
    var appointmentTime = new Date(dateString + "T" + timeString + ":00");
    return appointmentTime <= new Date();
}

// Danh sách giờ hẹn: ["07:00", "07:30", ... , "20:30"]
function buildTimeSlots() {
    var slots = [];
    for (var minute = OPEN_HOUR * 60; minute < CLOSE_HOUR * 60; minute += SLOT_MINUTES) {
        slots.push(pad2(Math.floor(minute / 60)) + ":" + pad2(minute % 60));
    }
    return slots;
}

// Hiện thông báo phía trên nút Đặt lịch. type: "danger" (lỗi) hoặc "primary" (thành công)
// Lưu ý: text phải là chữ an toàn (đã escapeHTML nếu có dữ liệu người dùng nhập)
function showMessage(type, text) {
    bookingMessage.innerHTML = '<div class="alert alert-' + type + ' py-2" role="alert">' + text + '</div>';
}

function clearMessage() {
    bookingMessage.innerHTML = "";
}


// ===== BƯỚC 3: DỮ LIỆU CỦA NGƯỜI ĐANG ĐĂNG NHẬP =====
var userKey = CarWorld.getUserKey();       // null nghĩa là chưa đăng nhập
var currentUser = CarWorld.getCurrentUser();

// Các xe đang được tick chọn (mặc định chọn tất cả xe trong Garage)
var selectedIds = CarWorld.getGarage().slice();

// id của lịch hẹn đang được chỉnh sửa (null = đang đặt lịch mới)
var editingId = null;


// ===== BƯỚC 4: PHẦN XE ĐÃ LƯU =====

// Lấy danh sách xe (đối tượng đầy đủ) từ danh sách id trong Garage
function getGarageCars() {
    var ids = CarWorld.getGarage();
    var cars = [];
    for (var i = 0; i < ids.length; i++) {
        var car = CarWorld.findCar(ids[i]);
        if (car !== null) {
            cars.push(car);
        }
    }
    return cars;
}

// Vẽ bảng xe đã lưu
function renderGarage() {
    var cars = getGarageCars();
    garageCount.textContent = cars.length;

    // Garage trống: hiện lời nhắn, ẩn bảng
    var isEmpty = (cars.length === 0);
    garageEmpty.classList.toggle("d-none", !isEmpty);
    garageTableWrap.classList.toggle("d-none", isEmpty);
    garageSummary.classList.toggle("d-none", isEmpty);

    var html = "";
    for (var i = 0; i < cars.length; i++) {
        var car = cars[i];
        var checked = (selectedIds.indexOf(car.id) !== -1) ? " checked" : "";

        html += '<tr>' +
            '<td class="text-center"><input class="form-check-input pick" type="checkbox" data-id="' + car.id + '"' + checked + '></td>' +
            '<td class="text-center"><img src="../images/' + car.image + '"' + ' onerror="this.onerror=null;this.src=\'../images/placeholder.svg\'" alt="' + CarWorld.escapeHTML(car.name) + '"></td>' +
            '<td><div class="fw-bold">' + CarWorld.escapeHTML(car.name) + '</div>' +
            '<div class="small text-muted">' + CarWorld.escapeHTML(car.brand) + ' · ' + CarWorld.escapeHTML(car.fuel) +
            ' · ' + car.km + ' km</div></td>' +
            '<td class="text-end">' + CarWorld.formatPrice(car.price) + 'đ</td>' +
            '<td class="text-center"><button type="button" class="btn btn-outline-danger btn-sm" data-remove="' + car.id + '">Xóa</button></td>' +
            '</tr>';
    }
    garageBody.innerHTML = html;

    updateSelection();
}

// Cập nhật: ô "chọn tất cả", dòng tổng kết, danh sách xe trong form đặt lịch
function updateSelection() {
    var cars = getGarageCars();
    var total = 0;
    var chipsHTML = "";
    var count = 0;

    for (var i = 0; i < cars.length; i++) {
        if (selectedIds.indexOf(cars[i].id) !== -1) {
            count++;
            total += cars[i].price;
            chipsHTML += '<span class="chosen-car"><i class="bi bi-car-front"></i>' + CarWorld.escapeHTML(cars[i].name) + '</span>';
        }
    }

    selectedCount.textContent = count;
    selectedTotal.textContent = CarWorld.formatPrice(total) + "đ";
    pickAll.checked = (cars.length > 0 && count === cars.length);

    if (chipsHTML === "") {
        chipsHTML = '<span class="text-muted">Chưa chọn xe nào. Hãy tick chọn xe trong bảng phía trên.</span>';
    }
    chosenCars.innerHTML = chipsHTML;
}

// Tick / bỏ tick 1 xe
garageBody.addEventListener("change", function (event) {
    if (!event.target.classList.contains("pick")) {
        return;
    }

    var id = event.target.getAttribute("data-id");
    var index = selectedIds.indexOf(id);

    if (event.target.checked && index === -1) {
        selectedIds.push(id);
    } else if (!event.target.checked && index !== -1) {
        selectedIds.splice(index, 1);
    }
    updateSelection();
});

// Tick / bỏ tick ô "chọn tất cả" trên tiêu đề bảng
pickAll.addEventListener("change", function () {
    if (pickAll.checked) {
        selectedIds = CarWorld.getGarage().slice();
    } else {
        selectedIds = [];
    }
    renderGarage();
});

// Bấm nút Xóa
garageBody.addEventListener("click", function (event) {
    var button = event.target.closest("[data-remove]");
    if (button === null) {
        return;
    }

    var id = button.getAttribute("data-remove");
    var car = CarWorld.findCar(id);

    if (!confirm("Xóa " + car.name + " khỏi Garage?")) {
        return;
    }

    CarWorld.removeFromGarage(id);
    var index = selectedIds.indexOf(id);
    if (index !== -1) {
        selectedIds.splice(index, 1);
    }
    renderGarage();
});


// ===== BƯỚC 5: CHỌN GIỜ HẸN =====

// Vẽ lại danh sách giờ theo ngày đang chọn.
// Giờ đã qua / đã kín / bạn đã đặt rồi sẽ bị làm mờ, không chọn được
function fillTimeSlots() {
    var date = dateInput.value;
    var oldChoice = timeSelect.value;

    if (date === "") {
        timeSelect.innerHTML = '<option value="">-- Chọn ngày trước --</option>';
        return;
    }

    var appointments = CarWorld.getAppointments();
    var slots = buildTimeSlots();
    var html = '<option value="">-- Chọn giờ --</option>';

    for (var i = 0; i < slots.length; i++) {
        var reason = "";
        var countInSlot = 0;
        var mineInSlot = false;

        for (var j = 0; j < appointments.length; j++) {
            if (appointments[j].date === date && appointments[j].time === slots[i] && appointments[j].id !== editingId) {
                countInSlot++;
                if (appointments[j].username === userKey) {
                    mineInSlot = true;
                }
            }
        }

        if (isPast(date, slots[i])) {
            reason = "đã qua";
        } else if (mineInSlot) {
            reason = "bạn đã đặt";
        } else if (countInSlot >= MAX_PER_SLOT) {
            reason = "đã kín";
        }

        if (reason === "") {
            html += '<option value="' + slots[i] + '">' + slots[i] + '</option>';
        } else {
            html += '<option value="' + slots[i] + '" disabled>' + slots[i] + ' (' + reason + ')</option>';
        }
    }

    timeSelect.innerHTML = html;

    // Giữ lại giờ đã chọn trước đó nếu giờ đó vẫn còn trống
    var stillOK = timeSelect.querySelector('option[value="' + oldChoice + '"]:not([disabled])');
    if (oldChoice !== "" && stillOK !== null) {
        timeSelect.value = oldChoice;
    }
}

dateInput.addEventListener("change", fillTimeSlots);


// ===== BƯỚC 6: ĐẶT LỊCH HẸN =====
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();   // chặn form tải lại trang
    clearMessage();

    // ----- 6.1: Lấy dữ liệu đã nhập -----
    var date = dateInput.value;
    var time = timeSelect.value;
    var name = nameInput.value.trim();
    var phone = phoneInput.value.replace(/[\s.\-]/g, "");   // bỏ khoảng trắng, dấu chấm, gạch ngang
    var note = noteInput.value.trim();

    // ----- 6.2: Kiểm tra từng ô, sai thì báo lỗi và dừng lại -----
    if (selectedIds.length === 0) {
        showMessage("danger", "Vui lòng tick chọn ít nhất 1 xe trong Garage để đặt lịch.");
        return;
    }

    if (date === "") {
        showMessage("danger", "Vui lòng chọn ngày hẹn.");
        dateInput.focus();
        return;
    }

    if (date < toDateString(new Date())) {
        showMessage("danger", "Ngày hẹn không được ở trong quá khứ.");
        dateInput.focus();
        return;
    }

    if (date > dateInput.max) {
        showMessage("danger", "Chỉ nhận đặt lịch trước tối đa " + MAX_DAYS_AHEAD + " ngày.");
        dateInput.focus();
        return;
    }

    if (time === "") {
        showMessage("danger", "Vui lòng chọn giờ hẹn.");
        timeSelect.focus();
        return;
    }

    if (isPast(date, time)) {
        showMessage("danger", "Giờ hẹn này đã qua, vui lòng chọn giờ khác.");
        fillTimeSlots();
        return;
    }

    if (name === "") {
        showMessage("danger", "Vui lòng nhập họ tên.");
        nameInput.focus();
        return;
    }

    // Số điện thoại Việt Nam: bắt đầu bằng 0 hoặc +84, theo sau là 9 chữ số
    if (!/^(0|\+84)[0-9]{9}$/.test(phone)) {
        showMessage("danger", "Số điện thoại không hợp lệ (ví dụ: 0901234567).");
        phoneInput.focus();
        return;
    }

    // ----- 6.3: Kiểm tra khung giờ còn trống không (phòng khi có người vừa đặt) -----
    var appointments = CarWorld.getAppointments();
    var countInSlot = 0;
    for (var i = 0; i < appointments.length; i++) {
        if (appointments[i].date === date && appointments[i].time === time && appointments[i].id !== editingId) {
            if (appointments[i].username === userKey) {
                showMessage("danger", "Bạn đã có lịch hẹn vào khung giờ này rồi.");
                fillTimeSlots();
                return;
            }
            countInSlot++;
        }
    }
    if (countInSlot >= MAX_PER_SLOT) {
        showMessage("danger", "Khung giờ này đã kín, vui lòng chọn giờ khác.");
        fillTimeSlots();
        return;
    }

    // ----- 6.4: Tạo lịch hẹn mới (hoặc cập nhật lịch đang sửa) và lưu lại -----
    // Lưu cả tên xe (không chỉ id) để sau này xe có bị xóa khỏi Garage thì lịch hẹn vẫn hiển thị đúng
    var carsOfAppointment = [];
    for (var k = 0; k < selectedIds.length; k++) {
        var car = CarWorld.findCar(selectedIds[k]);
        if (car !== null) {
            carsOfAppointment.push({ id: car.id, name: car.name });
        }
    }

    if (editingId === null) {
        // ĐẶT LỊCH MỚI
        appointments.push({
            id: "a" + Date.now(),
            username: userKey,
            cars: carsOfAppointment,
            purpose: purposeSelect.value,
            date: date,
            time: time,
            name: name,
            phone: phone,
            note: note
        });
        CarWorld.saveAppointments(appointments);

        showMessage("primary", "<b>Đặt lịch thành công!</b> Hẹn gặp bạn lúc <b>" + time + "</b>, " +
            showDate(date) + " tại showroom CarWorld.");
    } else {
        // CHỈNH SỬA LỊCH ĐÃ ĐẶT: tìm đúng lịch đó rồi ghi đè thông tin mới
        var found = false;
        for (var m = 0; m < appointments.length; m++) {
            if (appointments[m].id === editingId && appointments[m].username === userKey) {
                appointments[m].cars = carsOfAppointment;
                appointments[m].purpose = purposeSelect.value;
                appointments[m].date = date;
                appointments[m].time = time;
                appointments[m].name = name;
                appointments[m].phone = phone;
                appointments[m].note = note;
                found = true;
            }
        }

        if (!found) {
            // Lịch này đã bị hủy ở nơi khác (vd: mở 2 tab)
            exitEditMode();
            renderAppointments();
            showMessage("danger", "Không tìm thấy lịch hẹn cần sửa, có thể lịch đã bị hủy.");
            return;
        }

        CarWorld.saveAppointments(appointments);
        exitEditMode();
        showMessage("primary", "<b>Đã cập nhật lịch hẹn!</b> Lịch mới: <b>" + time + "</b>, " +
            showDate(date) + " tại showroom CarWorld.");
    }

    // ----- 6.5: Làm mới form và danh sách -----
    dateInput.value = "";
    noteInput.value = "";
    fillTimeSlots();
    renderAppointments();
});


// ===== BƯỚC 6B: CHỈNH SỬA LỊCH HẸN =====
// Bấm "Sửa lịch" -> đưa thông tin lịch hẹn lên form, sửa xong bấm "Lưu thay đổi"

// Thoát chế độ sửa: trả form về trạng thái đặt lịch mới
function exitEditMode() {
    editingId = null;
    bookingTitle.textContent = "Đặt lịch hẹn gặp xem xe, mua xe";
    bookingSubmit.innerHTML = '<i class="bi bi-calendar-check"></i> Đặt lịch hẹn';
    cancelEditButton.classList.add("d-none");
    editBanner.classList.add("d-none");
}

// Xóa trắng các ô của form (dùng khi hủy chỉnh sửa)
function resetBookingForm() {
    dateInput.value = "";
    noteInput.value = "";
    phoneInput.value = "";
    purposeSelect.selectedIndex = 0;
    if (currentUser !== null) {
        nameInput.value = currentUser.username;
    }
    fillTimeSlots();
}

function startEdit(id) {
    // Tìm lịch hẹn của chính mình
    var all = CarWorld.getAppointments();
    var item = null;
    for (var i = 0; i < all.length; i++) {
        if (all[i].id === id && all[i].username === userKey) {
            item = all[i];
        }
    }

    // Không có hoặc đã qua rồi thì không cho sửa
    if (item === null || isPast(item.date, item.time)) {
        return;
    }

    editingId = id;
    clearMessage();

    // Tick lại đúng những xe của lịch hẹn (chỉ tick được xe còn trong Garage)
    var inGarage = CarWorld.getGarage();
    var missing = [];
    selectedIds = [];
    for (var j = 0; j < item.cars.length; j++) {
        if (inGarage.indexOf(item.cars[j].id) !== -1) {
            selectedIds.push(item.cars[j].id);
        } else {
            missing.push(item.cars[j].name);
        }
    }
    renderGarage();

    // Điền thông tin cũ vào form
    purposeSelect.value = item.purpose;
    dateInput.value = item.date;
    fillTimeSlots();                  // vẽ lại giờ theo ngày đó
    timeSelect.value = item.time;
    nameInput.value = item.name;
    phoneInput.value = item.phone;
    noteInput.value = item.note;

    // Đổi giao diện sang chế độ sửa
    bookingTitle.textContent = "Chỉnh sửa lịch hẹn";
    bookingSubmit.innerHTML = '<i class="bi bi-check-lg"></i> Lưu thay đổi';
    cancelEditButton.classList.remove("d-none");
    editBanner.innerHTML = "Bạn đang chỉnh sửa lịch hẹn lúc <b>" + item.time + "</b>, " + showDate(item.date) +
        '. Hãy đổi ngày, giờ hoặc thông tin khác rồi bấm "Lưu thay đổi".';
    editBanner.classList.remove("d-none");

    if (missing.length > 0) {
        showMessage("danger", "Xe " + CarWorld.escapeHTML(missing.join(", ")) +
            " không còn trong Garage nên không được chọn lại.");
    }

    renderAppointments();             // tô sáng lịch đang sửa
    bookingForm.scrollIntoView({ behavior: "smooth", block: "center" });
}

// Bấm nút "Hủy chỉnh sửa": bỏ thay đổi, lịch hẹn giữ nguyên như cũ
cancelEditButton.addEventListener("click", function () {
    exitEditMode();
    resetBookingForm();
    clearMessage();
    renderAppointments();
});


// ===== BƯỚC 7: DANH SÁCH LỊCH HẸN CỦA BẠN =====
function renderAppointments() {
    var all = CarWorld.getAppointments();
    var mine = [];

    for (var i = 0; i < all.length; i++) {
        if (all[i].username === userKey) {
            mine.push(all[i]);
        }
    }

    // Sắp xếp theo thời gian, lịch gần nhất lên trước
    mine.sort(function (a, b) {
        return (a.date + a.time) < (b.date + b.time) ? -1 : 1;
    });

    if (mine.length === 0) {
        appointmentList.innerHTML = '<div class="empty-box"><i class="bi bi-calendar-x"></i>' +
            '<p class="mb-0">Bạn chưa có lịch hẹn nào.</p></div>';
        return;
    }

    var html = "";
    for (var j = 0; j < mine.length; j++) {
        var item = mine[j];
        var past = isPast(item.date, item.time);

        var carsHTML = "";
        for (var k = 0; k < item.cars.length; k++) {
            carsHTML += "<li>" + CarWorld.escapeHTML(item.cars[k].name) + "</li>";
        }

        var noteHTML = "";
        if (item.note !== "") {
            noteHTML = '<div class="appt-note"><i class="bi bi-chat-left-text"></i> ' + CarWorld.escapeHTML(item.note) + '</div>';
        }

        html += '<div class="appointment-item' + (past ? " past" : "") + (item.id === editingId ? " editing" : "") + '">' +
            '<div class="d-flex justify-content-between align-items-start gap-2">' +
            '<div class="appt-when"><i class="bi bi-calendar-event"></i> ' + item.time + ' · ' + showDate(item.date) + '</div>' +
            '<span class="appt-status">' + (past ? "Đã qua" : "Sắp tới") + '</span>' +
            '</div>' +
            '<div class="appt-purpose">' + CarWorld.escapeHTML(item.purpose) + '</div>' +
            '<ul class="appt-cars">' + carsHTML + '</ul>' +
            noteHTML +
            '<div class="appt-contact">' + CarWorld.escapeHTML(item.name) + ' · ' + CarWorld.escapeHTML(item.phone) + '</div>' +
            '<div class="d-flex gap-2 mt-2">' +
            (past ? "" : '<button type="button" class="btn btn-outline-primary btn-sm" data-edit="' + item.id + '"><i class="bi bi-pencil"></i> Sửa lịch</button>') +
            '<button type="button" class="btn btn-outline-danger btn-sm" data-cancel="' + item.id + '">' +
            (past ? "Xóa" : "Hủy lịch") + '</button>' +
            '</div>' +
            '</div>';
    }
    appointmentList.innerHTML = html;
}

// Bấm nút Sửa lịch / Hủy lịch / Xóa
appointmentList.addEventListener("click", function (event) {
    var editButton = event.target.closest("[data-edit]");
    if (editButton !== null) {
        startEdit(editButton.getAttribute("data-edit"));
        return;
    }

    var button = event.target.closest("[data-cancel]");
    if (button === null) {
        return;
    }

    if (!confirm("Bạn chắc chắn muốn hủy lịch hẹn này?")) {
        return;
    }

    var id = button.getAttribute("data-cancel");
    var all = CarWorld.getAppointments();
    var remaining = [];

    for (var i = 0; i < all.length; i++) {
        if (all[i].id !== id) {
            remaining.push(all[i]);
        }
    }

    CarWorld.saveAppointments(remaining);

    // Đang sửa đúng lịch vừa hủy thì thoát chế độ sửa
    if (id === editingId) {
        exitEditMode();
        resetBookingForm();
    }

    renderAppointments();
    fillTimeSlots();   // khung giờ vừa hủy được mở lại
});


// ===== BƯỚC 8: CHẠY LẦN ĐẦU KHI MỞ TRANG =====
if (userKey === null) {
    // Chưa đăng nhập: chỉ hiện lời nhắc đăng nhập
    loginRequired.classList.remove("d-none");
} else {
    garageContent.classList.remove("d-none");

    // Ô chọn ngày: từ hôm nay đến MAX_DAYS_AHEAD ngày sau
    var today = new Date();
    var lastDay = new Date();
    lastDay.setDate(today.getDate() + MAX_DAYS_AHEAD);
    dateInput.min = toDateString(today);
    dateInput.max = toDateString(lastDay);

    // Điền sẵn tên người đăng nhập (người dùng vẫn sửa được)
    if (currentUser !== null) {
        nameInput.value = currentUser.username;
    }

    renderGarage();
    renderAppointments();
}
