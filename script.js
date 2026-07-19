function update(previewPic) {
    // 1. Kiểm tra sự kiện kích hoạt trên console của trình duyệt
    console.log("Sự kiện update đã kích hoạt thành công!");
    
    // 2. In ra thuộc tính alt và src của ảnh đang di chuột qua để gỡ lỗi khi cần
    console.log("Alt: " + previewPic.alt);
    console.log("Source: " + previewPic.src);
    
    // 3. Chọn phần tử khung lớn có id="image"
    let imageDiv = document.getElementById("image");
    
    // 4. Thay đổi văn bản hiển thị thành nội dung của thẻ alt
    imageDiv.innerHTML = previewPic.alt;
    
    // 5. Thay đổi hình nền thành đường dẫn ảnh nhỏ đang tương tác
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
    // 1. Chọn phần tử khung lớn có id="image"
    let imageDiv = document.getElementById("image");
    
    // 2. Đưa url hình nền về giá trị rỗng ban đầu
    imageDiv.style.backgroundImage = "url('')";
    
    // 3. Khôi phục lại dòng chữ hướng dẫn mặc định ban đầu
    imageDiv.innerHTML = "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
}