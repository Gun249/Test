const courses = [
  {
    title: "COURSE1",
    desc: "บอกคร่าวๆว่าคอร์สนี้สอนอะไรยังไง",
    features: [
      "ทีมโปรดิวเซอร์มากประสบการณ์ ทำงานกับศิลปินชื่อดัง",
      "สตูดิโอมาตรฐานระดับสากล พร้อมอุปกรณ์ครบครัน",
      "ผลงานคุณภาพสูง รองรับทั้งตลาดเพลงไทยและสากล",
      "บริการแบบครบวงจร ตั้งแต่แต่งเพลง → อัดเสียง → มิกซ์ → โปรโมท"
    ],
    testimonials: [
      "“เพลงที่ทำออกมาคุณภาพดีเกินคาด ตรงตามสไตล์ของเราเป๊ะ” – คุณกานต์",
      "“ทีมงานมืออาชีพมาก ทำงานเร็วและใส่ใจทุกรายละเอียด” – คุณมีน",
      "“ช่วยแต่งเพลงให้แบรนด์เราได้เพราะติดหูมาก ยอดวิวพุ่งเลย” – คุณพีท"
    ],
    image: "images/c1_1.jpg"
  },
  {
    title: "COURSE2",
    desc: "บอกคร่าวๆว่าคอร์สนี้สอนอะไรยังไง",
    features: [
      "2ทีมโปรดิวเซอร์มากประสบการณ์ ทำงานกับศิลปินชื่อดัง",
      "สตูดิโอมาตรฐานระดับสากล พร้อมอุปกรณ์ครบครัน",
      "ผลงานคุณภาพสูง รองรับทั้งตลาดเพลงไทยและสากล",
      "บริการแบบครบวงจร ตั้งแต่แต่งเพลง → อัดเสียง → มิกซ์ → โปรโมท"
    ],
    testimonials: [
      "“เพลงที่ทำออกมาคุณภาพดีเกินคาด ตรงตามสไตล์ของเราเป๊ะ” – คุณกานต์",
      "“ทีมงานมืออาชีพมาก ทำงานเร็วและใส่ใจทุกรายละเอียด” – คุณมีน",
      "“ช่วยแต่งเพลงให้แบรนด์เราได้เพราะติดหูมาก ยอดวิวพุ่งเลย” – คุณพีท"
    ],
    image: "images/c2_1.jpg"
  },
  {
    title: "COURSE3",
    desc: "บอกคร่าวๆว่าคอร์สนี้สอนอะไรยังไง",
    features: [
      "3ทีมโปรดิวเซอร์มากประสบการณ์ ทำงานกับศิลปินชื่อดัง",
      "สตูดิโอมาตรฐานระดับสากล พร้อมอุปกรณ์ครบครัน",
      "ผลงานคุณภาพสูง รองรับทั้งตลาดเพลงไทยและสากล",
      "บริการแบบครบวงจร ตั้งแต่แต่งเพลง → อัดเสียง → มิกซ์ → โปรโมท"
    ],
    testimonials: [
      "“เพลงที่ทำออกมาคุณภาพดีเกินคาด ตรงตามสไตล์ของเราเป๊ะ” – คุณกานต์",
      "“ทีมงานมืออาชีพมาก ทำงานเร็วและใส่ใจทุกรายละเอียด” – คุณมีน",
      "“ช่วยแต่งเพลงให้แบรนด์เราได้เพราะติดหูมาก ยอดวิวพุ่งเลย” – คุณพีท"
    ],
    image: "images/c3_1.jpg"
  },
  {
    title: "COURSE4",
    desc: "บอกคร่าวๆว่าคอร์สนี้สอนอะไรยังไง",
    features: [
      "4ทีมโปรดิวเซอร์มากประสบการณ์ ทำงานกับศิลปินชื่อดัง",
      "สตูดิโอมาตรฐานระดับสากล พร้อมอุปกรณ์ครบครัน",
      "ผลงานคุณภาพสูง รองรับทั้งตลาดเพลงไทยและสากล",
      "บริการแบบครบวงจร ตั้งแต่แต่งเพลง → อัดเสียง → มิกซ์ → โปรโมท"
    ],
    testimonials: [
      "“เพลงที่ทำออกมาคุณภาพดีเกินคาด ตรงตามสไตล์ของเราเป๊ะ” – คุณกานต์",
      "“ทีมงานมืออาชีพมาก ทำงานเร็วและใส่ใจทุกรายละเอียด” – คุณมีน",
      "“ช่วยแต่งเพลงให้แบรนด์เราได้เพราะติดหูมาก ยอดวิวพุ่งเลย” – คุณพีท"
    ],
    image: "images/c4_1.jpg"
  }
];

function getCourseIndexFromURL() {
  const params = new URLSearchParams(window.location.search);
  const index = params.get("course");
  return index !== null ? parseInt(index) : 0;
}

function loadCourse(courseIndex) {
  const course = courses[courseIndex];

  document.getElementById('course-title').textContent = course.title;
  document.getElementById('course-desc').textContent = course.desc;

  const featuresUl = document.getElementById('course-features');
  featuresUl.innerHTML = "";
  course.features.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    featuresUl.appendChild(li);
  });

  const testimonialDiv = document.getElementById('course-testimonials');
  testimonialDiv.innerHTML = "";
  course.testimonials.forEach(t => {
    const div = document.createElement('div');
    div.classList.add('testimonial');
    div.textContent = t;
    testimonialDiv.appendChild(div);
  });

  document.getElementById('course-image').src = course.image;
}

document.addEventListener('DOMContentLoaded', () => {
  const courseIndex = getCourseIndexFromURL();
  loadCourse(courseIndex);

  // เปลี่ยนลิงก์สมัครให้ตรงคอร์ส
  const registerBtn = document.querySelector('.btn2');
  if(registerBtn){
    registerBtn.href = `regis.html?course=${courseIndex}`;
  }
});

