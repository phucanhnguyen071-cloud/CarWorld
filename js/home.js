/* =================================================================
   FILE: home.js
   Trang chủ (home.html): phần "Bộ sưu tập dành cho bạn".

   Có 5 nhóm xe, bấm nút nào thì hiện 6 xe của nhóm đó:
     - Nổi bật   : 6 xe do mình chọn sẵn (sửa danh sách featuredIds bên dưới)
     - Xe điện   : xe có nhiên liệu Electric
     - Hybrid    : xe có nhiên liệu Hybrid
     - Dưới 1 tỷ : các xe giá rẻ nhất
     - Xe sang   : các xe đắt nhất
   Dữ liệu xe lấy từ cars.js, cách vẽ thẻ xe và nút Save to Garage nằm trong common.js.
   ================================================================= */

// Id của 6 xe "Nổi bật" (id xem trong cars.js). Muốn đổi xe nổi bật thì sửa ở đây.
var featuredIds = [
    "mercedes-c300-amg",
    "bmw-430i-gran-coupe",
    "porsche-taycan-4s-cross",
    "toyota-camry-hev-premium",
    "tesla-model-s-plaid",
    "audi-a6"
];

var HOW_MANY = 6;   // mỗi nhóm hiện tối đa 6 xe

// Câu mô tả ngắn hiện dưới tiêu đề cho từng nhóm
var descriptions = {
    featured: "Những mẫu xe được khách hàng quan tâm nhiều nhất tại CarWorld.",
    electric: "Xe chạy điện hoàn toàn: êm ái, không xăng, chi phí vận hành thấp.",
    hybrid: "Kết hợp động cơ xăng và điện: tiết kiệm nhiên liệu mà vẫn mạnh mẽ.",
    budget: "Các mẫu xe có giá dưới 1 tỷ đồng, xếp từ giá thấp đến cao.",
    luxury: "Những mẫu xe sang đắt giá nhất, xếp từ giá cao xuống thấp."
};

var container = document.getElementById("featured-cars");
var tabs = document.querySelectorAll("#collection-tabs button");


// ===== HÀM: LẤY DANH SÁCH XE CỦA MỘT NHÓM =====
function getGroup(group) {
    var all = CarWorld.cars;
    var result = [];
    var i;

    if (group === "featured") {
        for (i = 0; i < featuredIds.length; i++) {
            var car = CarWorld.findCar(featuredIds[i]);
            if (car !== null) {
                result.push(car);
            }
        }
        return result;
    }

    if (group === "electric" || group === "hybrid") {
        var fuelName = "electric";
        if (group === "hybrid") {
            fuelName = "hybrid";
        }
        for (i = 0; i < all.length; i++) {
            if (all[i].fuel.toLowerCase() === fuelName) {
                result.push(all[i]);
            }
        }
        return result.slice(0, HOW_MANY);
    }

    if (group === "budget") {
        for (i = 0; i < all.length; i++) {
            if (all[i].price < 1000000000) {
                result.push(all[i]);
            }
        }
        // Xếp từ rẻ đến đắt
        result.sort(function (a, b) { return a.price - b.price; });
        return result.slice(0, HOW_MANY);
    }

    // group === "luxury": lấy xe đắt nhất
    result = all.slice();
    result.sort(function (a, b) { return b.price - a.price; });
    return result.slice(0, HOW_MANY);
}


// ===== HÀM: HIỆN MỘT NHÓM LÊN TRANG =====
function showGroup(group) {
    CarWorld.renderCars(container, getGroup(group));
    document.getElementById("collection-desc").textContent = descriptions[group];

    // Nút của nhóm đang chọn thì sáng lên
    for (var i = 0; i < tabs.length; i++) {
        if (tabs[i].getAttribute("data-group") === group) {
            tabs[i].classList.add("active");
        } else {
            tabs[i].classList.remove("active");
        }
    }
}


// ===== GẮN SỰ KIỆN BẤM CHO TỪNG NÚT NHÓM =====
for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function () {
        showGroup(this.getAttribute("data-group"));
    });
}


// ===== CHẠY LẦN ĐẦU: hiện nhóm "Nổi bật" và tổng số xe trên nút "Xem tất cả" =====
document.getElementById("total-cars").textContent = CarWorld.cars.length;
showGroup("featured");
