/* =================================================================
   FILE: cars.js
   DỮ LIỆU XE của CarWorld - dùng chung cho Home, Models và Garage.

   Muốn thêm xe mới: chép 1 dòng { ... } bên dưới, đổi id (không được
   trùng với xe khác), rồi bỏ ảnh vào thư mục images.
     id      : mã xe, dùng để lưu vào Garage (viết thường, nối bằng dấu -)
     brand   : hãng xe, phải trùng với chữ trên nút lọc ở trang Models
     price   : giá tiền (số nguyên, không có dấu chấm)
     km      : số km đã đi
     image   : tên file ảnh trong thư mục images
   ================================================================= */

window.CarWorld = {
    cars: [
        {
            id: "tesla-model-s-plaid",
            brand: "Tesla",
            name: "Tesla Model S Plaid",
            price: 3524860800,
            km: 2000,
            gearbox: "Auto",
            fuel: "Electric",
            image: "Tesla Model S Plaid.jpe"
        },
        {
            id: "mercedes-c300-amg",
            brand: "Mercedes-Benz",
            name: "Mercedes-Benz C300 AMG",
            price: 2089000000,
            km: 0,
            gearbox: "Auto",
            fuel: "Gasoline",
            image: "Mercedes-benz.avif"
        },
        {
            id: "suzuki-swift",
            brand: "Suzuki",
            name: "Suzuki Swift",
            price: 577000000,
            km: 6000,
            gearbox: "Auto",
            fuel: "Gasoline",
            image: "Suzuki Swift.png"
        },
        {
            id: "audi-a6",
            brand: "Audi",
            name: "Audi A6",
            price: 2799000000,
            km: 500,
            gearbox: "Auto",
            fuel: "Hybrid",
            image: "Audi A6.png"
        },
        {
            id: "bmw-430i-gran-coupe",
            brand: "BMW",
            name: "BMW 430i Gran Coupe",
            price: 3159000000,
            km: 5000,
            gearbox: "Auto",
            fuel: "Gasoline",
            image: "BMW 430i.jpe"
        },
        {
            id: "porsche-taycan-4s-cross",
            brand: "Porsche",
            name: "Porsche Taycan 4S Cross",
            price: 4720000000,
            km: 0,
            gearbox: "Auto",
            fuel: "Electric",
            image: "Porsche_Taycan_Cross_Turismo.jpg"
        },

        {
            id: "Mercedes-Maybach-S-Class",
            brand: "Mercedes-Benz",
            name: "Mercedes-Maybach S-Class",
            price: 14890000000,
            km: 400,
            gearbox: "Auto",
            fuel: "gasoline",
            image: "mercedes-maybach-sl.avif"
        },

        /* ===== 30 XE MỚI =====
           Ảnh: bỏ file vào thư mục images với đúng tên ghi ở 'image'
           (ví dụ toyota-camry-hev-premium.png). Chưa có ảnh thì web hiện ảnh tạm. */
        // ----- Toyota -----
        { id: "toyota-camry-hev-premium", brand: "Toyota", name: "Toyota Camry HEV Premium", price: 1320000000, km: 0, gearbox: "Auto", fuel: "Hybrid", image: "toyota-camry-hev-premium.png" },
        { id: "toyota-corolla-cross-1-8v", brand: "Toyota", name: "Toyota Corolla Cross 1.8V", price: 820000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "toyota-corolla-cross-1-8v.png" },
        { id: "toyota-vios-1-5g-cvt", brand: "Toyota", name: "Toyota Vios 1.5G CVT", price: 545000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "toyota-vios-1-5g-cvt.png" },
        // ----- Honda -----
        { id: "honda-city", brand: "Honda", name: "Honda City", price: 539000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "honda-city.jpe" },
        { id: "honda-civic", brand: "Honda", name: "Honda Civic", price: 789000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "honda-civic.jpe" },
        { id: "honda-cr-v", brand: "Honda", name: "Honda CR-V", price: 1039000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "honda-cr-v.jpe" },
        // ----- BMW -----
        { id: "bmw-3-series", brand: "BMW", name: "BMW 3 Series (320i)", price: 1699000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "bmw-3-series.jpg" },
        { id: "bmw-x3", brand: "BMW", name: "BMW X3", price: 2299000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "bmw-x3.jpe" },
        { id: "bmw-5-series", brand: "BMW", name: "BMW 5 Series", price: 2589000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "bmw-5-series.jpe" },
        // ----- Mercedes-Benz -----
        { id: "mercedes-c200-avantgarde", brand: "Mercedes-Benz", name: "Mercedes-Benz C 200 Avantgarde", price: 1599000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mercedes-c200-avantgarde.jpe" },
        { id: "mercedes-glc-200-4matic", brand: "Mercedes-Benz", name: "Mercedes-Benz GLC 200 4MATIC", price: 1999000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mercedes-glc-200-4matic.jpe" },
        { id: "mercedes-e200-avantgarde", brand: "Mercedes-Benz", name: "Mercedes-Benz E 200 Avantgarde", price: 2189000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mercedes-e200-avantgarde.jpe" },
        // ----- Ford -----
        { id: "ford-ranger-wildtrak-2-0", brand: "Ford", name: "Ford Ranger Wildtrak 2.0L AT 4x4", price: 979000000, km: 0, gearbox: "Auto", fuel: "Diesel", image: "ford-ranger-wildtrak-2-0.jpe" },
        { id: "ford-everest-titanium-plus", brand: "Ford", name: "Ford Everest Titanium+ 2.0L AT 4x4", price: 1335000000, km: 0, gearbox: "Auto", fuel: "Diesel", image: "ford-everest-titanium-plus.jpe" },
        { id: "ford-territory-titanium", brand: "Ford", name: "Ford Territory Titanium 1.5 AT", price: 819000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "ford-territory-titanium.jpg" },
        // ----- Hyundai -----
        { id: "hyundai-accent-1-5-at", brand: "Hyundai", name: "Hyundai Accent 1.5 AT", price: 489000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "hyundai-accent-1-5-at.jpe" },
        { id: "hyundai-creta-cao-cap", brand: "Hyundai", name: "Hyundai Creta Cao cấp", price: 705000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "hyundai-creta-cao-cap.jpe" },
        { id: "hyundai-santafe-calligraphy-turbo", brand: "Hyundai", name: "Hyundai Santa Fe Calligraphy Turbo", price: 1365000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "hyundai-santafe-calligraphy-turbo.webp" },
        // ----- Kia -----
        { id: "kia-seltos-1-5-turbo-luxury", brand: "Kia", name: "Kia Seltos 1.5 Turbo Luxury", price: 665000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "kia-seltos-1-5-turbo-luxury.webp" },
        { id: "kia-carnival-2-2d-premium-7s", brand: "Kia", name: "Kia Carnival 2.2D Premium 7S", price: 1499000000, km: 0, gearbox: "Auto", fuel: "Diesel", image: "kia-carnival-2-2d-premium-7s.webp" },
        { id: "kia-sonet-1-5-luxury", brand: "Kia", name: "Kia Sonet 1.5L Luxury", price: 529000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "kia-sonet-1-5-luxury.jpe" },
        // ----- Porsche -----
        { id: "porsche-macan-t", brand: "Porsche", name: "Porsche Macan T", price: 3570000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "porsche-macan-t.jpe" },
        { id: "porsche-cayenne", brand: "Porsche", name: "Porsche Cayenne", price: 5420000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "porsche-cayenne.jpe" },
        { id: "porsche-911-carrera", brand: "Porsche", name: "Porsche 911 Carrera Coupé", price: 9090000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "porsche-911-carrera.jpe" },
        // ----- Audi -----
        { id: "audi-a4-40-tfsi", brand: "Audi", name: "Audi A4 40 TFSI Advanced Plus", price: 1790000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "audi-a4-40-tfsi.jpe" },
        { id: "audi-a6-s-line", brand: "Audi", name: "Audi A6 S line 2.0 TFSI", price: 2799000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "audi-a6-s-line.jpg" },
        { id: "audi-q5-s-line", brand: "Audi", name: "Audi Q5 TFSI quattro S line", price: 2849000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "audi-q5-s-line.jpe" },
        // ----- Lexus -----
        { id: "lexus-es-350h-premium", brand: "Lexus", name: "Lexus ES 350h Premium", price: 2340000000, km: 0, gearbox: "Auto", fuel: "Hybrid", image: "lexus-es-350h-premium.jpe" },
        { id: "lexus-nx-350h", brand: "Lexus", name: "Lexus NX 350h", price: 3270000000, km: 0, gearbox: "Auto", fuel: "Hybrid", image: "lexus-nx-350h.jpe" },
        { id: "lexus-rx-350h-premium", brand: "Lexus", name: "Lexus RX 350h Premium", price: 3350000000, km: 0, gearbox: "Auto", fuel: "Hybrid", image: "lexus-rx-350h-premium.jpg" },

        /* ===== XE BỔ SUNG: mỗi hãng trên trang Models có ít nhất 4 xe =====
           Giá chỉ để tham khảo. Ảnh: bỏ file .webp đúng tên 'image' vào thư mục images. */
        // ----- Bổ sung cho các hãng đã có (giá niêm yết tại Việt Nam, tham khảo) -----
        { id: "toyota-fortuner-2-4l-4x2-at", brand: "Toyota", name: "Toyota Fortuner 2.4L 4x2 AT", price: 1185000000, km: 0, gearbox: "Auto", fuel: "Diesel", image: "toyota-fortuner-2-4l-4x2-at.webp" },
        { id: "honda-hr-v-l", brand: "Honda", name: "Honda HR-V L", price: 871000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "honda-hr-v-l.jpe" },
        { id: "ford-ranger-xls-2-0l-4x2-at", brand: "Ford", name: "Ford Ranger XLS 2.0L 4x2 AT", price: 707000000, km: 0, gearbox: "Auto", fuel: "Diesel", image: "ford-ranger-xls-2-0l-4x2-at.jpe" },
        { id: "hyundai-tucson-2-0-xang-dac-biet", brand: "Hyundai", name: "Hyundai Tucson 2.0 Xăng đặc biệt", price: 859000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "hyundai-tucson-2-0-xang-dac-biet.webp" },
        { id: "kia-sorento-2-5g-signature-awd", brand: "Kia", name: "Kia Sorento 2.5G Signature AWD", price: 1279000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "kia-sorento-2-5g-signature-awd.jpe" },
        { id: "lexus-lx-600-urban", brand: "Lexus", name: "Lexus LX 600 Urban", price: 8590000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "lexus-lx-600-urban.webp" },
        // ----- Tesla - hãng chưa bán chính thức tại VN: giá quy đổi từ giá Mỹ (1 USD = 26.000đ), chưa gồm thuế nhập khẩu -----
        { id: "tesla-model-3-long-range", brand: "Tesla", name: "Tesla Model 3 Long Range", price: 1090000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "tesla-model-3-long-range.jpe" },
        { id: "tesla-model-y-long-range", brand: "Tesla", name: "Tesla Model Y Long Range", price: 1220000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "tesla-model-y-long-range.jpe" },
        { id: "tesla-model-x", brand: "Tesla", name: "Tesla Model X", price: 2080000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "tesla-model-x.jpe" },
        // ----- Suzuki - giá niêm yết tại Việt Nam, tham khảo -----
        { id: "suzuki-ertiga-hybrid", brand: "Suzuki", name: "Suzuki Ertiga Hybrid", price: 539000000, km: 0, gearbox: "Auto", fuel: "Hybrid", image: "suzuki-ertiga-hybrid.jpe" },
        { id: "suzuki-xl7-hybrid", brand: "Suzuki", name: "Suzuki XL7 Hybrid", price: 599000000, km: 0, gearbox: "Auto", fuel: "Hybrid", image: "suzuki-xl7-hybrid.jpe" },
        { id: "suzuki-jimny", brand: "Suzuki", name: "Suzuki Jimny", price: 789000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "suzuki-jimny.jpe" },
        // ----- Volkswagen - giá niêm yết tại Việt Nam, tham khảo -----
        { id: "volkswagen-virtus-1-0-tsi", brand: "Volkswagen", name: "Volkswagen Virtus 1.0 TSI", price: 949000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "volkswagen-virtus-1-0-tsi.jpe" },
        { id: "volkswagen-tiguan-2-0-tsi", brand: "Volkswagen", name: "Volkswagen Tiguan 2.0 TSI", price: 1799000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "volkswagen-tiguan-2-0-tsi.jpe" },
        { id: "volkswagen-teramont", brand: "Volkswagen", name: "Volkswagen Teramont", price: 2349000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "volkswagen-teramont.jpg" },
        { id: "volkswagen-touareg", brand: "Volkswagen", name: "Volkswagen Touareg", price: 3099000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "volkswagen-touareg.jpe" },
        // ----- BYD - giá niêm yết tại Việt Nam, tham khảo -----
        { id: "byd-dolphin", brand: "BYD", name: "BYD Dolphin", price: 659000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "byd-dolphin.jpe" },
        { id: "byd-atto-3", brand: "BYD", name: "BYD Atto 3", price: 766000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "byd-atto-3.jpe" },
        { id: "byd-sealion-6-dm-i", brand: "BYD", name: "BYD Sealion 6 DM-i", price: 899000000, km: 0, gearbox: "Auto", fuel: "Hybrid", image: "byd-sealion-6-dm-i.jpe" },
        { id: "byd-seal-premium", brand: "BYD", name: "BYD Seal Premium", price: 1289000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "byd-seal-premium.jpg" },
        // ----- General Motors (Chevrolet, Cadillac) - quy đổi từ giá Mỹ (1 USD = 26.000đ), chưa gồm thuế nhập khẩu -----
        { id: "chevrolet-silverado-1500", brand: "General Motors", name: "Chevrolet Silverado 1500", price: 990000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "chevrolet-silverado-1500.jpe" },
        { id: "chevrolet-corvette-stingray", brand: "General Motors", name: "Chevrolet Corvette Stingray", price: 1820000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "chevrolet-corvette-stingray.jpe" },
        { id: "cadillac-lyriq", brand: "General Motors", name: "Cadillac Lyriq", price: 1510000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "cadillac-lyriq.jpe" },
        { id: "cadillac-escalade", brand: "General Motors", name: "Cadillac Escalade", price: 2340000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "cadillac-escalade.jpe" },
        // ----- Stellantis (Peugeot, Jeep) - giá tham khảo tại Việt Nam -----
        { id: "peugeot-2008-gt", brand: "Stellantis", name: "Peugeot 2008 GT", price: 799000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "peugeot-2008-gt.jpe" },
        { id: "peugeot-3008-gt", brand: "Stellantis", name: "Peugeot 3008 GT", price: 1199000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "peugeot-3008-gt.webp" },
        { id: "peugeot-5008-gt", brand: "Stellantis", name: "Peugeot 5008 GT", price: 1349000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "peugeot-5008-gt.webp" },
        { id: "jeep-wrangler-rubicon", brand: "Stellantis", name: "Jeep Wrangler Rubicon", price: 3099000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "jeep-wrangler-rubicon.png" },
        // ----- Nissan - giá tham khảo tại Việt Nam -----
        { id: "nissan-almera-cvt", brand: "Nissan", name: "Nissan Almera CVT", price: 579000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "nissan-almera-cvt.webp" },
        { id: "nissan-kicks-e-power", brand: "Nissan", name: "Nissan Kicks e-POWER", price: 789000000, km: 0, gearbox: "Auto", fuel: "Hybrid", image: "nissan-kicks-e-power.jpg" },
        { id: "nissan-navara-vl-2-5-at-4x4", brand: "Nissan", name: "Nissan Navara VL 2.5 AT 4x4", price: 895000000, km: 0, gearbox: "Auto", fuel: "Diesel", image: "nissan-navara-vl-2-5-at-4x4.jpe" },
        { id: "nissan-x-trail-v-series", brand: "Nissan", name: "Nissan X-Trail V-Series", price: 1039000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "nissan-x-trail-v-series.jpe" },
        // ----- SAIC (MG) - giá tham khảo tại Việt Nam -----
        { id: "mg-zs-luxury", brand: "SAIC", name: "MG ZS Luxury", price: 559000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mg-zs-luxury.jpe" },
        { id: "mg5-luxury", brand: "SAIC", name: "MG5 Luxury", price: 569000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mg5-luxury.jpe" },
        { id: "mg-hs-luxury", brand: "SAIC", name: "MG HS Luxury", price: 689000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mg-hs-luxury.jpe" },
        { id: "mg4-electric-luxury", brand: "SAIC", name: "MG4 Electric Luxury", price: 699000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "mg4-electric-luxury.jpe" },
        // ----- Geely - giá tham khảo tại Việt Nam -----
        { id: "geely-coolray", brand: "Geely", name: "Geely Coolray", price: 579000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "geely-coolray.jpe" },
        { id: "geely-ex5", brand: "Geely", name: "Geely EX5", price: 769000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "geely-ex5.jpg" },
        { id: "geely-starray", brand: "Geely", name: "Geely Starray", price: 819000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "geely-starray.webp" },
        { id: "geely-monjaro", brand: "Geely", name: "Geely Monjaro", price: 1349000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "geely-monjaro.jpg" },
        // ----- Renault - hãng chưa bán chính thức tại VN: giá quy đổi từ giá châu Âu (1 EUR = 28.500đ), chưa gồm thuế nhập khẩu -----
        { id: "renault-clio", brand: "Renault", name: "Renault Clio", price: 570000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "renault-clio.jpe" },
        { id: "renault-captur", brand: "Renault", name: "Renault Captur", price: 740000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "renault-captur.jpe" },
        { id: "renault-arkana", brand: "Renault", name: "Renault Arkana", price: 860000000, km: 0, gearbox: "Auto", fuel: "Hybrid", image: "renault-arkana.jpe" },
        { id: "renault-megane-e-tech", brand: "Renault", name: "Renault Megane E-Tech", price: 1030000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "renault-megane-e-tech.jpe" },
        // ----- Xiaomi - xe chỉ bán tại Trung Quốc: giá quy đổi từ giá niêm yết (1 CNY = 3.650đ), chưa gồm thuế nhập khẩu -----
        { id: "xiaomi-su7", brand: "Xiaomi", name: "Xiaomi SU7", price: 788000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "xiaomi-su7.jpe" },
        { id: "xiaomi-su7-pro", brand: "Xiaomi", name: "Xiaomi SU7 Pro", price: 898000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "xiaomi-su7-pro.jpe" },
        { id: "xiaomi-yu7", brand: "Xiaomi", name: "Xiaomi YU7", price: 925000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "xiaomi-yu7.jpe" },
        { id: "xiaomi-su7-max", brand: "Xiaomi", name: "Xiaomi SU7 Max", price: 1095000000, km: 0, gearbox: "Auto", fuel: "Electric", image: "xiaomi-su7-max.jpe" },
        // ----- Mazda - giá tham khảo tại Việt Nam -----
        { id: "mazda3-1-5l-deluxe", brand: "Mazda", name: "Mazda3 1.5L Deluxe", price: 579000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mazda3-1-5l-deluxe.webp" },
        { id: "mazda-cx-30-luxury", brand: "Mazda", name: "Mazda CX-30 Luxury", price: 699000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mazda-cx-30-luxury.webp" },
        { id: "mazda-cx-5-2-0-deluxe", brand: "Mazda", name: "Mazda CX-5 2.0 Deluxe", price: 749000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mazda-cx-5-2-0-deluxe.webp" },
        { id: "mazda-cx-8-luxury", brand: "Mazda", name: "Mazda CX-8 Luxury", price: 959000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "mazda-cx-8-luxury.webp" },
        // ----- Tata - xe chỉ bán tại Ấn Độ: giá quy đổi từ giá niêm yết (1 INR = 300đ), chưa gồm thuế nhập khẩu -----
        { id: "tata-punch", brand: "Tata", name: "Tata Punch", price: 184000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "tata-punch.jpe" },
        { id: "tata-nexon", brand: "Tata", name: "Tata Nexon", price: 240000000, km: 0, gearbox: "Auto", fuel: "Gasoline", image: "tata-nexon.jpe" },
        { id: "tata-harrier", brand: "Tata", name: "Tata Harrier", price: 450000000, km: 0, gearbox: "Auto", fuel: "Diesel", image: "tata-harrier.avif" },
        { id: "tata-safari", brand: "Tata", name: "Tata Safari", price: 465000000, km: 0, gearbox: "Auto", fuel: "Diesel", image: "tata-safari.avif" }
    ]
};


/* =================================================================
   LƯU XE VÀO LOCALSTORAGE
   - Lần đầu mở web: chép danh sách xe ở trên vào localStorage (key "cars").
   - Từ lần sau: các trang đọc danh sách xe từ localStorage.
   - Khi sửa danh sách xe ở trên (thêm xe, đổi ảnh...), hãy TĂNG số
     carsVersion để web nạp lại danh sách mới.
   ================================================================= */
var carsVersion = "5";

try {
    var savedCars = JSON.parse(localStorage.getItem("cars"));
    var savedVersion = localStorage.getItem("carsVersion");

    if (savedCars === null || savedVersion !== carsVersion) {
        // Chưa có hoặc đã cũ -> lưu danh sách mới
        localStorage.setItem("cars", JSON.stringify(CarWorld.cars));
        localStorage.setItem("carsVersion", carsVersion);
    } else {
        // Dùng danh sách đã lưu
        CarWorld.cars = savedCars;
    }
} catch (error) {
    // localStorage bị chặn/lỗi -> cứ dùng danh sách có sẵn ở trên
}
