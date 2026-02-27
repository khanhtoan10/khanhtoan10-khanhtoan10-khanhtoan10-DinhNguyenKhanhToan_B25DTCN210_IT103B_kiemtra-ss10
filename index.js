const products = [
    {id: "P01", name: "Laptop Macboook Pro M3", price: 2000, catelogy: "Laptop", inStock:true },
    {id: "P02", name: "chuột không dây logitech", price: 45, catelogy: "phụ kiện", inStock:true },
    {id: "P03", name: "bàn phím cơ keychron", price: 95, catelogy: "phụ kiện", inStock:false },
    {id: "P04", name: "màn hình dell utrasharp", price: 450, catelogy: "màn hình", inStock:true },
    {id: "P05", name: "tai nghe sony WH-1000XM5", price: 350, catelogy: "phụ kiện", inStock:true },
]

const product = products.find(item => item.id === "P03");

if (product) {
    console.log(product);
} else {
    console.log("Không tìm thấy sản phẩm");
}


const productUpdate = products.every(item => item.price > 0);

if (productUpdate) {
    console.log("Dữ liệu bảng giá hợp lệ");
} else {
    console.log("Phát hiện sản phẩm chưa cập nhật giá");
}

