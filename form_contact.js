// ✅ ฟังก์ชันช่วยเช็คว่าช่องที่กรอกไม่ว่างเปล่า
function isNotEmpty(input){
    return input.value.trim() !== ""; 
}

// ✅ เช็คว่า Email กรอกถูกตามรูปแบบของอีเมล
function isValidEmail(input){
    return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(input.value.trim());
}

function contactValidation() {
    const name = document.getElementById('name');       // ช่องชื่อ
    const email = document.getElementById('email');     // ช่องอีเมล
    const subject = document.getElementById('subject'); // ช่องหัวข้อ
    const message = document.getElementById('message'); // ช่องข้อความ

    // --- Validation ---
    // ถ้าไม่กรอกชื่อ → แจ้งเตือน + focus กลับไปที่ช่องนั้น
    if(!isNotEmpty(name)){
        Swal.fire({icon:'error', title:'กรุณากรอกชื่อ'});
        name.focus(); 
        return false;
    }

    // ถ้าอีเมลไม่ถูกต้อง → แจ้งเตือน
    if(!isValidEmail(email)){
        Swal.fire({icon:'error', title:'กรุณากรอก Email ให้ถูกต้อง'});
        email.focus();
        return false;
    }

    // ถ้าไม่กรอกหัวข้อ → แจ้งเตือน
    if(!isNotEmpty(subject)){
        Swal.fire({icon:'error', title:'กรุณากรอกหัวข้อ'});
        subject.focus();
        return false;
    }

    // ถ้าไม่กรอกข้อความ → แจ้งเตือน
    if(!isNotEmpty(message)){
        Swal.fire({icon:'error', title:'กรุณากรอกข้อความ'});
        message.focus();
        return false;
    }

    // ถ้าทุกอย่างถูกต้อง → โชว์ popup success แล้ว reset ฟอร์ม
    Swal.fire({
        icon:'success',
        title:'ส่งข้อความสำเร็จ ✅',
        text:'ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง',
        confirmButtonText:'ตกลง'
    }).then(() => {
        document.getElementById('contactForm').reset(); // ล้างข้อมูลในฟอร์ม
    });

    return false; 
}

document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault(); // กันการ submit แบบ default (ไม่ให้รีเฟรช)
    contactValidation(); // เรียกใช้ฟังก์ชัน validate
});
