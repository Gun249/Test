
// ฟังก์ชันช่วยตรวจสอบค่าที่ผู้ใช้กรอก

function isjobSelected(gender) {
    return gender.value !== "";
}

// ✅ ตรวจสอบว่าเป็นชื่อ
function isValidName(inputtxt) {
    const val = inputtxt.value.trim();
    return /^[A-Za-zก-๙\s]+$/.test(val) && val !== "";
}

// ✅ ตรวจสอบว่าอีเมลตรงรูปแบบ เช่น example@mail.com
function isValidEmail(uemail) {
    const val = uemail.value.trim();
    return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(val);
}

// ✅ ตรวจสอบว่าเป็นเบอร์มือถือไทย 10 หลัก
// เริ่มด้วย 0 และเลขถัดมาเป็น 6, 8, 9
function isValidPhone(uphone) {
    const val = uphone.value.trim();
    return /^[0][689]\d{8}$/.test(val);
}

// ✅ ตรวจสอบว่าผู้ใช้เลือกระดับการศึกษาแล้ว
function isEducationSelected(education) {
    return education.value !== "";
}

// ✅ ตรวจสอบว่าผู้ใช้เลือกเพศแล้ว
function isGenderSelected(gender) {
    return gender.value !== "";
}

// ✅ ตรวจสอบว่าเลือกCatยัง
function isCatSelected() {
    const catOptions = document.getElementsByName("cat");
    for (let i = 0; i < catOptions.length; i++) {
        if (catOptions[i].checked) {
            return true; // เจอตัวที่เลือกแล้ว
        }
    }
    return false; // ไม่มีอันถูกเลือกเลย
}

// ✅ ตรวจสอบว่าที่อยู่ไม่ว่าง และมีเฉพาะตัวอักษรไทย/อังกฤษ/ตัวเลข/สัญลักษณ์ , . - /
function isValidAddress(uaddress) {
    const val = uaddress.value.trim();
    return /^[A-Za-zก-๙0-9\s,.\-\/]+$/.test(val) && val !== "";
}

// ✅ ตรวจสอบว่าประสบการณ์ทำงานเป็นตัวเลข >= 0
function isValidExperience(exp) {
    const val = exp.value.trim();
    return val !== "" && !isNaN(val) && Number(val) >= 0;
}

// ✅ ตรวจสอบว่าทักษะไม่ปล่อยว่าง
function isValidSkills(skills) {
    return skills.value.trim() !== "";
}

// ✅ ตรวจสอบว่ามีการเลือกวันเกิดแล้ว
function isValidDate(dateInput) {
    return dateInput.value.trim() !== "";
}

// --- Main validation function ---
// ฟังก์ชันหลักที่จะถูกเรียกเมื่อผู้ใช้กด "ส่งใบสมัคร"
function formValidation() {
    // ดึงค่าจากฟอร์มแต่ละ input
    const job = document.registration.job;
    const ufname = document.registration.fname;
    const ulname = document.registration.lname;
    const uemail = document.registration.email;
    const uphone = document.registration.phone;
    const education = document.registration.Education;
    const gender = document.registration.gender;
    const uaddress = document.registration.subject;
    const experience = document.registration.experience;
    const skills = document.registration.skills;
    const birthdate = document.registration.birthdate;


    // เช็คตำแหน่งงานห้ามให้ว่าง
    if (!isjobSelected(job)) {
        Swal.fire({ icon: 'error', title: 'กรุณาเลือกตำแหน่งงานที่สนใจสมัคร' });
        job.focus(); return false;
    }

    // เช็ค First Name ห้ามให้ว่าง
    if (!isValidName(ufname)) {
        Swal.fire({ icon: 'error', title: 'กรุณากรอก First Name ถูกต้อง' });
        ufname.focus();
        return false;
    }

    // เช็ค Last Name ห้ามให้ว่าง
    if (!isValidName(ulname)) {
        Swal.fire({ icon: 'error', title: 'กรุณากรอก Last Name ถูกต้อง' });
        ulname.focus();
        return false;
    }

    // เช็ควันเกิดห้ามให้ว่าง
    if (!isValidDate(birthdate)) {
        Swal.fire({ icon: 'error', title: 'กรุณาเลือกวันเกิด' });
        birthdate.focus();
        return false;
    }

    // เช็ค Email ห้ามให้ว่าง
    if (!isValidEmail(uemail)) {
        Swal.fire({ icon: 'error', title: 'กรุณากรอก Email ถูกต้อง' });
        uemail.focus();
        return false;
    }

    // เช็คเบอร์มือถือห้ามให้ว่าง
    if (!isValidPhone(uphone)) {
        Swal.fire({ icon: 'error', title: 'กรุณากรอกเบอร์มือถือไทย 10 หลัก' });
        uphone.focus();
        return false;
    }

    // เช็คการศึกษาห้ามให้ว่าง
    if (!isEducationSelected(education)) {
        Swal.fire({ icon: 'error', title: 'กรุณาเลือกระดับการศึกษา' });
        education.focus();
        return false;
    }

    // เช็คเพศ
    if (!isGenderSelected(gender)) {
        Swal.fire({ icon: 'error', title: 'กรุณาเลือกเพศ' });
        gender.focus();
        return false;
    }

    // เช็คหัวข้อ "คุณชอบกินแมวหรือไม่"
    if (!isCatSelected()) {
        Swal.fire({ icon: 'error', title: 'กรุณาเลือกความเห็นเกี่ยวกับการกินแมว' });
        return false;
    }

    // เช็คที่อยู่
    if (!isValidAddress(uaddress)) {
        Swal.fire({ icon: 'error', title: 'กรุณากรอก Address ถูกต้อง' });
        uaddress.focus();
        return false;
    }

    // เช็คประสบการณ์ทำงาน
    if (!isValidExperience(experience)) {
        Swal.fire({ icon: 'error', title: 'กรุณากรอกประสบการณ์ทำงาน' });
        experience.focus();
        return false;
    }

    // เช็คทักษะ
    if (!isValidSkills(skills)) {
        Swal.fire({ icon: 'error', title: 'กรุณากรอกทักษะ/ความสามารถ' });
        skills.focus();
        return false;
    }

    // ถ้าผ่านทุกเงื่อนไข → โชว์ success + redirect
    Swal.fire({
        icon: 'success',
        title: 'ส่งใบสมัครสำเร็จ ✅',
        confirmButtonText: 'OK'
    }).then(() => { window.location.href = "index.html"; });

    return false; // กันการ reload หน้า
}
