// ✅ ฟังก์ชันเช็คว่าช่องไม่ว่าง
function isNotEmpty(input){
    return input.value.trim() !== "";
}

// ✅ เช็ค Email
function isValidEmail(input){
    return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(input.value.trim());
}

// ✅ ตรวจสอบฟอร์มสมัคร
function regisValidation() {
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const course = document.getElementById('course');
    const payment = document.getElementById('payment');
    const message = document.getElementById('message');
    const agree = document.getElementById('agree');

    if(!isNotEmpty(name)){
        Swal.fire({icon:'error', title:'กรุณากรอกชื่อ'});
        name.focus();
        return false;
    }
    if(!isValidEmail(email)){
        Swal.fire({icon:'error', title:'กรุณากรอก Email ให้ถูกต้อง'});
        email.focus();
        return false;
    }
    if(course.value === ""){
        Swal.fire({icon:'error', title:'กรุณาเลือกคอร์ส'});
        course.focus();
        return false;
    }
    if(payment.value === ""){
        Swal.fire({icon:'error', title:'กรุณาเลือกช่องทางชำระเงิน'});
        payment.focus();
        return false;
    }
    if(!agree.checked){
        Swal.fire({icon:'error', title:'กรุณายอมรับเงื่อนไขและนโยบาย'});
        agree.focus();
        return false;
    }

    Swal.fire({
        icon:'success',
        title:'สมัครเรียบร้อย ✅',
        text:'ทีมงานจะติดต่อกลับเพื่อยืนยันการสมัครและแจ้งวิธีชำระเงิน',
        confirmButtonText:'ตกลง'
    }).then(() => {
        document.getElementById('regisForm').reset();
    });

    return false;
}

// ✅ ฟอร์ม submit
document.getElementById('regisForm').addEventListener('submit', function(e){
    e.preventDefault();
    regisValidation();
});

// ✅ ข้อมูลคอร์ส
const courses = [
  { title: "COURSE1" },
  { title: "COURSE2" },
  { title: "COURSE3" },
  { title: "COURSE4" }
];

// ✅ ฟังก์ชันดึง index คอร์สจาก URL
function getCourseIndexFromURL() {
  const params = new URLSearchParams(window.location.search);
  const index = params.get("course");
  return index !== null ? parseInt(index) : 0;
}

// ✅ แสดงชื่อคอร์สบนฟอร์ม
function loadCourseOnForm() {
  const courseIndex = getCourseIndexFromURL();
  const course = courses[courseIndex];
  if(course){
    document.getElementById('courseName').value = course.title;
    document.getElementById('course').value = course.title; // hidden input
  }
}

// ✅ เรียกใช้ตอนหน้าโหลด
document.addEventListener('DOMContentLoaded', () => {
    loadCourseOnForm();
});
