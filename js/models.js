/* =================================================================
   FILE: models.js
   Trang danh mục xe (models.html):
     - Vẽ tất cả xe trong cars.js
     - Bấm nút hãng xe bên trái để lọc xe theo hãng
     - Nếu có từ khóa tìm kiếm trên menu (models.html?q=...) thì lọc theo từ khóa
   Cách vẽ thẻ xe và nút Save to Garage nằm trong common.js.
   ================================================================= */

var carList = document.getElementById("car-list");
var brandButtons = document.querySelectorAll(".select .btn");
var searchInput = document.querySelector('.navbar input[type="search"]');

var priceFilter = document.getElementById("price-filter");   // ô chọn mức giá
var sortBy = document.getElementById("sort-by");              // ô chọn cách sắp xếp
var carCount = document.getElementById("car-count");          // dòng "Có n xe"

var currentBrand = "ALL";   // hãng đang chọn
var keyword = "";           // từ khóa tìm kiếm


// ===== BƯỚC 1: LẤY TỪ KHÓA TỪ ĐƯỜNG DẪN (nếu có) =====
// Ví dụ models.html?q=bmw  ->  keyword = "bmw"
var params = new URLSearchParams(window.location.search);
if (params.get("q") !== null) {
    keyword = params.get("q").trim();
    searchInput.value = keyword;       // điền lại từ khóa vào ô tìm kiếm
    currentBrand = "";                 // đang tìm kiếm nên không nút hãng nào sáng
}


// ===== BƯỚC 2: HÀM LỌC VÀ VẼ XE =====
function showCars() {
    var result = [];

    for (var i = 0; i < CarWorld.cars.length; i++) {
        var car = CarWorld.cars[i];

        // Đúng hãng đang chọn (hoặc đang chọn ALL / đang tìm kiếm)?
        var okBrand = (currentBrand === "ALL" || currentBrand === "" || car.brand === currentBrand);

        // Có chứa từ khóa trong tên hoặc hãng không? (không phân biệt hoa/thường)
        var text = (car.name + " " + car.brand).toLowerCase();
        var okKeyword = (keyword === "" || text.indexOf(keyword.toLowerCase()) !== -1);

        // Đúng mức giá đang chọn không? (đơn vị: tỷ đồng)
        var ty = car.price / 1000000000;
        var okPrice = true;
        if (priceFilter.value === "1") {
            okPrice = ty < 1;
        } else if (priceFilter.value === "2") {
            okPrice = ty >= 1 && ty < 2;
        } else if (priceFilter.value === "3") {
            okPrice = ty >= 2 && ty < 3;
        } else if (priceFilter.value === "4") {
            okPrice = ty >= 3;
        }

        if (okBrand && okKeyword && okPrice) {
            result.push(car);
        }
    }

    // Sắp xếp (mặc định giữ nguyên thứ tự trong cars.js)
    if (sortBy.value === "asc") {
        result.sort(function (a, b) { return a.price - b.price; });
    } else if (sortBy.value === "desc") {
        result.sort(function (a, b) { return b.price - a.price; });
    } else if (sortBy.value === "name") {
        result.sort(function (a, b) { return a.name.localeCompare(b.name); });
    }

    carCount.textContent = "Có " + result.length + " xe";

    if (result.length === 0) {
        carList.innerHTML = '<p class="no-result">Chưa có xe phù hợp. Bạn thử chọn hãng khác nhé!</p>';
    } else {
        CarWorld.renderCars(carList, result);
    }
}

// Đánh dấu nút hãng đang chọn bằng class "active"
function markActiveButton() {
    for (var i = 0; i < brandButtons.length; i++) {
        if (brandButtons[i].textContent.trim() === currentBrand) {
            brandButtons[i].classList.add("active");
        } else {
            brandButtons[i].classList.remove("active");
        }
    }
}


// ===== BƯỚC 3: GẮN SỰ KIỆN BẤM CHO TỪNG NÚT HÃNG XE =====
for (var i = 0; i < brandButtons.length; i++) {
    brandButtons[i].addEventListener("click", function () {
        currentBrand = this.textContent.trim();   // chữ trên nút chính là tên hãng
        keyword = "";                             // chọn hãng thì bỏ từ khóa tìm kiếm
        searchInput.value = "";
        markActiveButton();
        showCars();
    });
}


// Đổi mức giá hoặc cách sắp xếp thì vẽ lại danh sách
priceFilter.addEventListener("change", showCars);
sortBy.addEventListener("change", showCars);


// ===== BƯỚC 4: CHẠY LẦN ĐẦU KHI MỞ TRANG =====
markActiveButton();
showCars();
