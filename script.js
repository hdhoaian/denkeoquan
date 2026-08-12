// Lấy phần đèn
const lantern = document.getElementById("lantern");

// Góc quay hiện tại
let rotation = 0;

// Trạng thái quay
let isPaused = false;

// Tốc độ quay
const speed = 0.3;

// Hàm quay đèn
function rotateLantern() {
    if (!isPaused) {
        rotation += speed;
        lantern.style.transform = `rotateY(${rotation}deg)`;
    }

    requestAnimationFrame(rotateLantern);
}

// Khi rê chuột vào đèn → dừng
lantern.addEventListener("mouseenter", function () {
    isPaused = true;
});

// Khi rê chuột ra khỏi đèn → quay tiếp
lantern.addEventListener("mouseleave", function () {
    isPaused = false;
});

// Bắt đầu quay
rotateLantern();