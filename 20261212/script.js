
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    // ป้องกันการรีโหลดหน้าเว็บ
    event.preventDefault();

    // รับค่าจากช่องกรอกข้อมูล
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // ตรวจสอบว่ากรอกข้อมูลครบหรือไม่
    if (name === "" || email === "" ||
        subject === "" || message === "") {

        alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
        return;
    }

    // ตรวจสอบรูปแบบอีเมล
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("กรุณากรอกอีเมลให้ถูกต้อง");
        return;
    }

    // แจ้งผลเมื่อกรอกข้อมูลครบ
    alert("ส่งข้อความเสร็จสิ้น");

    // ล้างข้อมูลในฟอร์ม
    form.reset();

});
