let authAccount = null;      // บัญชีที่ล็อกอินเข้ามา ('student' | 'advisor' | 'staff')
let currentRole = 'student'; // โหมดมุมมองปัจจุบัน ('student' | 'advisor' | 'staff')
let currentPage = 'overview';
let searchTerm = '';
let centralFilter = 'ทั้งหมด';
let subPhaseFilter = 'ทั้งหมด';
let drillStudentId = null;
let selectedReviewSubId = null;
let activeUploadSubId = null;

const users = {
  student: { name: 'ธนารีย์ ขัตติยะลา', id: '66310199', roleText: 'นิสิต', email: 'tanaree66@nu.ac.th', phone: '089-456-7890', avatar: 'ธ', canSwitch: false },
  advisor: { name: 'ผศ.ดร.สมชาย ใจดี', id: 'ADV-MATH-08', roleText: 'อาจารย์ที่ปรึกษา', email: 'somchai.p@nu.ac.th', phone: '055-963-123 ต่อ 408', avatar: 'ส', canSwitch: true },
  staff: { name: 'เจ้าหน้าที่ประจำภาควิชา', id: 'STF-MATH-02', roleText: 'เจ้าหน้าที่/แอดมิน', email: 'staff.math@nu.ac.th', phone: '055-963-100', avatar: 'จ', canSwitch: false }
};

let academicTerms = [
  { id: '2/2569', name: 'ภาคเรียนที่ 2/2569', active: true, archived: false, count: 4 },
  { id: '1/2569', name: 'ภาคเรียนที่ 1/2569', active: false, archived: true, count: 18 },
  { id: '2/2568', name: 'ภาคเรียนที่ 2/2568', active: false, archived: true, count: 15 }
];

let announcements = [
  { id: 'a1', title: 'แจ้งกำหนดการสอบนำเสนอวิชาสัมมนา ภาคเรียนที่ 2/2569', audience: 'ทุกคน', date: '20 ธ.ค. 2569', body: 'การสอบนำเสนอจะจัดขึ้นวันที่ 8–9 ม.ค. 2570 ณ อาคาร SC2 ชั้น 3 กรุณาตรวจสอบห้องสอบในตารางสอบรวม' },
  { id: 'a2', title: 'ขอความร่วมมืออาจารย์ยืนยันรายชื่อกรรมการสอบ', audience: 'เฉพาะอาจารย์', date: '18 ธ.ค. 2569', body: 'กรุณาตรวจสอบและยืนยันวันเวลาสอบของนิสิตในที่ปรึกษาภายในวันที่ 25 ธ.ค. 2569' }
];

let advisorDirectory = [
  { id: 'ADV-01', name: 'ผศ.ดร.สมชาย ใจดี', email: 'somchai.p@nu.ac.th', role: 'อาจารย์ที่ปรึกษา / แอดมินประจำวิชา' },
  { id: 'ADV-02', name: 'รศ.ดร.นภาลัย จันทร์เพ็ญ', email: 'napalai.j@nu.ac.th', role: 'อาจารย์ที่ปรึกษา / กรรมการสอบ' },
  { id: 'ADV-03', name: 'อ.ดร.วิชญ์ พงศ์พัฒน์', email: 'wit.p@nu.ac.th', role: 'อาจารย์ที่ปรึกษา / กรรมการสอบ' }
];

let phases = [
  { key: 1, title: 'ช่วงที่ 1: ระยะเริ่มต้น', desc: 'เลือกอาจารย์ที่ปรึกษาและเสนอหัวข้อสัมมนา', deadline: '2026-11-25T23:59', allowLate: true },
  { key: 2, title: 'ช่วงที่ 2: ระหว่างดำเนินการ', desc: 'ติดตามความก้าวหน้าและขออนุมัติสอบ', deadline: '2026-12-15T23:59', allowLate: true },
  { key: 3, title: 'ช่วงที่ 3: ก่อนสอบนำเสนอ', desc: 'ส่งร่างเล่มรายงานและสไลด์นำเสนอ', deadline: '2026-12-20T23:59', allowLate: true },
  { key: 4, title: 'ช่วงที่ 4: หลังสอบนำเสนอ', desc: 'ส่งเล่มรายงานฉบับสมบูรณ์และรับรองการแก้ไข', deadline: '2027-01-18T23:59', allowLate: false }
];

let studentsList = [
  { id: '66310199', name: 'ธนารีย์ ขัตติยะลา', email: 'tanaree66@nu.ac.th', advisor: 'ผศ.ดร.สมชาย ใจดี', topic: 'ตัวแบบทางคณิตศาสตร์และการเรียนรู้ของเครื่องสำหรับการพยากรณ์คุณภาพอากาศ' },
  { id: '66310204', name: 'กิตติพงศ์ วงศ์สุวรรณ', email: 'kittipong66@nu.ac.th', advisor: 'ผศ.ดร.สมชาย ใจดี', topic: 'การวิเคราะห์เสถียรภาพของระบบสมการเชิงอนุพันธ์ไม่เชิงเส้นในระบาดวิทยา' },
  { id: '66310315', name: 'ศิริพร แสงทอง', email: 'siriporn66@nu.ac.th', advisor: 'รศ.ดร.นภาลัย จันทร์เพ็ญ', topic: 'การหาค่าเหมาะที่สุดแบบหลายวัตถุประสงค์สำหรับการจัดตารางเดินรถโดยสาร' },
  { id: '66310418', name: 'ณัฐพล ศรีสุข', email: 'nattapol66@nu.ac.th', advisor: 'อ.ดร.วิชญ์ พงศ์พัฒน์', topic: 'การประยุกต์ใช้ทฤษฎีกราฟในการวิเคราะห์โครงข่ายโลจิสติกส์ระดับภูมิภาค' }
];

let centralDocs = [
  { id: 'c1', code: 'สม.01', title: 'แบบเลือกอาจารย์ที่ปรึกษา (สม.01)', cat: 'แบบฟอร์ม', ext: 'PDF', size: '320 KB', updated: '1 พ.ย. 2569', desc: 'ใช้ยื่นขอแต่งตั้งอาจารย์ที่ปรึกษาประจำวิชาสัมมนาภายในสัปดาห์ที่ 2 ของภาคการศึกษา' },
  { id: 'c2', code: 'สม.02', title: 'แบบเสนอหัวข้อสัมมนา (สม.02)', cat: 'แบบฟอร์ม', ext: 'PDF', size: '410 KB', updated: '1 พ.ย. 2569', desc: 'แบบฟอร์มเสนอชื่อหัวข้อภาษาไทย-อังกฤษ พร้อมวัตถุประสงค์และขอบเขตการศึกษา' },
  { id: 'c3', code: 'สม.03', title: 'แบบบันทึกการเข้าพบอาจารย์ที่ปรึกษา (สม.03)', cat: 'แบบฟอร์ม', ext: 'PDF', size: '280 KB', updated: '5 พ.ย. 2569', desc: 'ตารางบันทึกความก้าวหน้าและลายเซ็นอาจารย์ที่ปรึกษาในแต่ละสัปดาห์' },
  { id: 'c4', code: 'สม.04', title: 'ใบขออนุมัติสอบและรับรองการแก้ไข (สม.04)', cat: 'แบบฟอร์ม', ext: 'PDF', size: '350 KB', updated: '5 พ.ย. 2569', desc: 'ใช้ขออนุมัติขึ้นสอบนำเสนอ และรับรองการแก้ไขเล่มรายงานหลังสอบเสร็จสิ้น' },
  { id: 'c5', code: 'GUIDE', title: 'คู่มือการเขียนรายงานสัมมนา ภาควิชาคณิตศาสตร์', cat: 'คู่มือและเกณฑ์', ext: 'PDF', size: '2.4 MB', updated: '10 พ.ย. 2569', desc: 'ข้อกำหนดรูปแบบฟอนต์ การอ้างอิง การพิมพ์สมการคณิตศาสตร์ และการจัดหน้าเล่มรายงาน' },
  { id: 'c6', code: 'TPL-1', title: 'เทมเพลตรายงานสัมมนา (LaTeX & Word)', cat: 'เทมเพลต', ext: 'ZIP (LaTeX)', size: '1.8 MB', updated: '10 พ.ย. 2569', desc: 'ไฟล์ต้นแบบสำหรับเขียนเล่มรายงานสัมมนาด้วย LaTeX (Overleaf) และ Microsoft Word' },
  { id: 'c7', code: 'TPL-2', title: 'เทมเพลตสไลด์นำเสนอวิชาสัมมนา (Slide Template)', cat: 'เทมเพลต', ext: 'PPTX', size: '3.1 MB', updated: '12 พ.ย. 2569', desc: 'เทมเพลตงานนำเสนอมาตรฐานภาควิชาคณิตศาสตร์ มหาวิทยาลัยนเรศวร' },
  { id: 'c8', code: 'RUBRIC', title: 'เกณฑ์การให้คะแนนและการประเมินผล (Rubric)', cat: 'คู่มือและเกณฑ์', ext: 'PDF', size: '540 KB', updated: '12 พ.ย. 2569', desc: 'รายละเอียดสัดส่วนคะแนนการเข้าพบ เล่มรายงาน และการนำเสนอหน้าชั้นเรียน' }
];

let submissions = [
  { id: 's1', studentId: '66310199', phase: 1, title: '1. แบบเลือกอาจารย์ที่ปรึกษา (สม.01)', status: 'approved', submittedAt: '2026-11-12T14:20', feedback: 'เอกสารครบถ้วน', versions: [{ v: 'v1', file: 'SM01_66310199.pdf', date: '2026-11-12T14:20' }] },
  { id: 's2', studentId: '66310199', phase: 1, title: '2. แบบเสนอหัวข้อสัมมนา (Proposal)', status: 'approved', submittedAt: '2026-11-23T18:05', feedback: '', versions: [{ v: 'v1', file: 'Proposal_v1.pdf', date: '2026-11-20T10:00' }, { v: 'v2', file: 'Proposal_66310199_v2.pdf', date: '2026-11-23T18:05' }] },
  { id: 's3', studentId: '66310199', phase: 2, title: '3. บันทึกการเข้าพบ (Logbook)', status: 'pending', submittedAt: '2026-12-14T16:40', feedback: '', versions: [{ v: 'v1', file: 'Logbook_66310199.pdf', date: '2026-12-14T16:40' }] },
  { id: 's4', studentId: '66310199', phase: 2, title: '4. ใบขออนุมัติสอบสัมมนา', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's5', studentId: '66310199', phase: 3, title: '5. ร่างเล่มรายงาน (Draft)', status: 'revision', submittedAt: '2026-12-21T09:15', feedback: 'กรุณาเพิ่มนิยามตัวแปรในบทที่ 2 และจัดรูปแบบสมการให้ตรงกับคู่มือ', versions: [{ v: 'v1', file: 'Draft_Report_66310199.pdf', date: '2026-12-21T09:15' }] },
  { id: 's6', studentId: '66310199', phase: 3, title: '6. สไลด์นำเสนอ (Slides)', status: 'pending', submittedAt: '2026-12-21T10:50', feedback: '', versions: [{ v: 'v1', file: 'Slides_66310199.pdf', date: '2026-12-21T10:50' }] },
  { id: 's7', studentId: '66310199', phase: 4, title: '7. เล่มรายงานฉบับสมบูรณ์ (Final Report)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's8', studentId: '66310199', phase: 4, title: '8. ใบรับรองการแก้ไข (Revision Certificate)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },

  { id: 's9', studentId: '66310204', phase: 1, title: '1. แบบเลือกอาจารย์ที่ปรึกษา (สม.01)', status: 'approved', submittedAt: '2026-11-10T09:00', feedback: '', versions: [{ v: 'v1', file: 'SM01_66310204.pdf', date: '2026-11-10T09:00' }] },
  { id: 's10', studentId: '66310204', phase: 1, title: '2. แบบเสนอหัวข้อสัมมนา (Proposal)', status: 'approved', submittedAt: '2026-11-18T14:00', feedback: '', versions: [{ v: 'v1', file: 'Proposal_66310204.pdf', date: '2026-11-18T14:00' }] },
  { id: 's11', studentId: '66310204', phase: 2, title: '3. บันทึกการเข้าพบ (Logbook)', status: 'approved', submittedAt: '2026-12-08T10:20', feedback: '', versions: [{ v: 'v1', file: 'Logbook_66310204.pdf', date: '2026-12-08T10:20' }] },
  { id: 's12', studentId: '66310204', phase: 2, title: '4. ใบขออนุมัติสอบสัมมนา', status: 'approved', submittedAt: '2026-12-11T15:10', feedback: '', versions: [{ v: 'v1', file: 'ExamReq_66310204.pdf', date: '2026-12-11T15:10' }] },
  { id: 's13', studentId: '66310204', phase: 3, title: '5. ร่างเล่มรายงาน (Draft)', status: 'approved', submittedAt: '2026-12-17T13:00', feedback: '', versions: [{ v: 'v1', file: 'Draft_66310204.pdf', date: '2026-12-17T13:00' }] },
  { id: 's14', studentId: '66310204', phase: 3, title: '6. สไลด์นำเสนอ (Slides)', status: 'approved', submittedAt: '2026-12-18T16:00', feedback: '', versions: [{ v: 'v1', file: 'Slides_66310204.pdf', date: '2026-12-18T16:00' }] },
  { id: 's15', studentId: '66310204', phase: 4, title: '7. เล่มรายงานฉบับสมบูรณ์ (Final Report)', status: 'approved', submittedAt: '2026-12-19T11:20', feedback: '', versions: [{ v: 'v1', file: 'Final_66310204.pdf', date: '2026-12-19T11:20' }] },
  { id: 's16', studentId: '66310204', phase: 4, title: '8. ใบรับรองการแก้ไข (Revision Certificate)', status: 'approved', submittedAt: '2026-12-20T09:45', feedback: '', versions: [{ v: 'v1', file: 'RevCert_66310204.pdf', date: '2026-12-20T09:45' }] },

  { id: 's17', studentId: '66310315', phase: 1, title: '1. แบบเลือกอาจารย์ที่ปรึกษา (สม.01)', status: 'approved', submittedAt: '2026-11-14T11:00', feedback: '', versions: [{ v: 'v1', file: 'SM01_66310315.pdf', date: '2026-11-14T11:00' }] },
  { id: 's18', studentId: '66310315', phase: 1, title: '2. แบบเสนอหัวข้อสัมมนา (Proposal)', status: 'approved', submittedAt: '2026-11-24T17:30', feedback: '', versions: [{ v: 'v1', file: 'Proposal_66310315.pdf', date: '2026-11-24T17:30' }] },
  { id: 's19', studentId: '66310315', phase: 2, title: '3. บันทึกการเข้าพบ (Logbook)', status: 'pending', submittedAt: '2026-12-16T08:40', feedback: '', versions: [{ v: 'v1', file: 'Logbook_66310315.pdf', date: '2026-12-16T08:40' }] },
  { id: 's20', studentId: '66310315', phase: 2, title: '4. ใบขออนุมัติสอบสัมมนา', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's21', studentId: '66310315', phase: 3, title: '5. ร่างเล่มรายงาน (Draft)', status: 'pending', submittedAt: '2026-12-20T14:25', feedback: '', versions: [{ v: 'v1', file: 'Draft_66310315.pdf', date: '2026-12-20T14:25' }] },
  { id: 's22', studentId: '66310315', phase: 3, title: '6. สไลด์นำเสนอ (Slides)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's23', studentId: '66310315', phase: 4, title: '7. เล่มรายงานฉบับสมบูรณ์ (Final Report)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's24', studentId: '66310315', phase: 4, title: '8. ใบรับรองการแก้ไข (Revision Certificate)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },

  { id: 's25', studentId: '66310418', phase: 1, title: '1. แบบเลือกอาจารย์ที่ปรึกษา (สม.01)', status: 'approved', submittedAt: '2026-11-15T10:15', feedback: '', versions: [{ v: 'v1', file: 'SM01_66310418.pdf', date: '2026-11-15T10:15' }] },
  { id: 's26', studentId: '66310418', phase: 1, title: '2. แบบเสนอหัวข้อสัมมนา (Proposal)', status: 'revision', submittedAt: '2026-11-27T13:10', feedback: 'กรุณาปรับวัตถุประสงค์ข้อที่ 2 ให้ชัดเจนขึ้น', versions: [{ v: 'v1', file: 'Proposal_66310418.pdf', date: '2026-11-27T13:10' }] },
  { id: 's27', studentId: '66310418', phase: 2, title: '3. บันทึกการเข้าพบ (Logbook)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's28', studentId: '66310418', phase: 2, title: '4. ใบขออนุมัติสอบสัมมนา', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's29', studentId: '66310418', phase: 3, title: '5. ร่างเล่มรายงาน (Draft)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's30', studentId: '66310418', phase: 3, title: '6. สไลด์นำเสนอ (Slides)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's31', studentId: '66310418', phase: 4, title: '7. เล่มรายงานฉบับสมบูรณ์ (Final Report)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] },
  { id: 's32', studentId: '66310418', phase: 4, title: '8. ใบรับรองการแก้ไข (Revision Certificate)', status: 'not_submitted', submittedAt: '', feedback: '', versions: [] }
];

let logbooks = [
  { id: 'l1', studentId: '66310199', week: 'สัปดาห์ที่ 4', date: '20 ธ.ค. 2569', summary: 'ส่งสไลด์นำเสนอและร่างบทที่ 2 เพื่อตรวจความถูกต้อง', checked: false },
  { id: 'l2', studentId: '66310204', week: 'สัปดาห์ที่ 4', date: '19 ธ.ค. 2569', summary: 'ส่งเล่มรายงานฉบับสมบูรณ์และใบรับรองการแก้ไข', checked: true },
  { id: 'l3', studentId: '66310315', week: 'สัปดาห์ที่ 3', date: '16 ธ.ค. 2569', summary: 'ทบทวนอัลกอริทึม NSGA-II และเตรียมร่างเล่มรายงาน', checked: false },
  { id: 'l4', studentId: '66310199', week: 'สัปดาห์ที่ 3', date: '08 ธ.ค. 2569', summary: 'รวบรวมข้อมูล PM2.5 จังหวัดพิษณุโลกย้อนหลัง 3 ปี', checked: true }
];

let committees = [
  { id: 'cm1', studentId: '66310199', member: 'รศ.ดร.นภาลัย จันทร์เพ็ญ', examDate: '2027-01-08 09:30', room: 'SC2-304', confirmed: true },
  { id: 'cm2', studentId: '66310204', member: 'อ.ดร.วิชญ์ พงศ์พัฒน์', examDate: '2027-01-08 11:00', room: 'SC2-304', confirmed: true },
  { id: 'cm3', studentId: '66310315', member: 'ผศ.ดร.สมชาย ใจดี', examDate: '2027-01-09 10:00', room: 'SC2-305', confirmed: false },
  { id: 'cm4', studentId: '66310418', member: 'ยังไม่ระบุ', examDate: 'ยังไม่กำหนด', room: '-', confirmed: false }
];

const calendarItems = [
  { date: '15 พ.ย. 2569', title: 'กำหนดส่งแบบเลือกอาจารย์ที่ปรึกษา (สม.01)', phase: 'ระยะเริ่มต้น' },
  { date: '25 พ.ย. 2569', title: 'กำหนดส่งแบบเสนอหัวข้อสัมมนา (Proposal)', phase: 'ระยะเริ่มต้น' },
  { date: '15 ธ.ค. 2569', title: 'กำหนดส่งบันทึกการเข้าพบและใบขออนุมัติสอบ', phase: 'ระหว่างดำเนินการ' },
  { date: '20 ธ.ค. 2569', title: 'กำหนดส่งร่างเล่มรายงาน (Draft) และสไลด์นำเสนอ', phase: 'ก่อนสอบนำเสนอ' },
  { date: '08 ม.ค. 2570', title: 'วันสอบนำเสนอวิชาสัมมนา (ห้อง SC2-304)', phase: 'ก่อนสอบนำเสนอ' },
  { date: '18 ม.ค. 2570', title: 'กำหนดส่งเล่มสมบูรณ์และใบรับรองการแก้ไข', phase: 'หลังสอบนำเสนอ' }
];

let notifications = [
  { id: 1, title: 'คิวรอตรวจใหม่: สไลด์นำเสนอ (Slides)', desc: 'ธนารีย์ ขัตติยะลา อัปโหลดไฟล์ Slides_66310199.pdf', time: '10 นาทีที่แล้ว', dot: 'dot-yellow', read: false },
  { id: 2, title: 'ต้องแก้ไข: ร่างเล่มรายงาน (Draft)', desc: 'ผศ.ดร.สมชาย ใจดี แนบข้อเสนอแนะให้เพิ่มนิยามตัวแปรบทที่ 2', time: '1 ชั่วโมงที่แล้ว', dot: 'dot-red', read: false },
  { id: 3, title: 'ส่งครบสมบูรณ์ 8/8 รายการ', desc: 'กิตติพงศ์ วงศ์สุวรรณ ได้รับอนุมัติครบทุกช่วงเวลาแล้ว', time: 'เมื่อวาน', dot: 'dot-green', read: true }
];

// Helpers
function formatDateThai(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }) + ' ' +
    d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.';
}

function isLate(sub) {
  if (!sub.submittedAt) return false;
  const p = phases.find(x => x.key === sub.phase);
  if (!p) return false;
  return new Date(sub.submittedAt).getTime() > new Date(p.deadline).getTime();
}

function timingBadge(sub) {
  if (!sub.submittedAt) return '';
  return isLate(sub) ? `<span class="pill-late">ส่งช้า</span>` : `<span class="pill-ontime">ส่งตรงเวลา</span>`;
}

function statusBadge(status) {
  const map = {
    approved: { text: 'อนุมัติแล้ว', cls: 'badge-approved' },
    pending: { text: 'รอตรวจ', cls: 'badge-pending' },
    revision: { text: 'ต้องแก้ไข', cls: 'badge-revision' },
    not_submitted: { text: 'ยังไม่ส่ง', cls: 'badge-not_submitted' }
  };
  const s = map[status] || map.not_submitted;
  return `<span class="badge ${s.cls}"><span class="badge-dot"></span>${s.text}</span>`;
}

function getStudentName(id) {
  const s = studentsList.find(x => x.id === id);
  return s ? s.name : id;
}

function showToast(msg, dotClass = 'dot-orange') {
  const el = document.getElementById('toast');
  el.innerHTML = `<span class="dot-sm ${dotClass}" style="margin-top:0"></span><span>${msg}</span>`;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
}

function pushNotif(title, desc, dot = 'dot-orange') {
  notifications.unshift({ id: Date.now(), title, desc, time: 'เมื่อสักครู่', dot, read: false });
  renderNotifications();
}

function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

// Auth & Role Switcher
function togglePassword() {
  const inp = document.getElementById('loginPassword');
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const err = document.getElementById('loginError');
  if (!email.endsWith('@nu.ac.th')) {
    err.textContent = 'อนุญาตเฉพาะอีเมลมหาวิทยาลัยนเรศวร (@nu.ac.th) เท่านั้น';
    err.classList.remove('hidden');
    return;
  }
  err.classList.add('hidden');
  if (email.includes('somchai')) authAccount = 'advisor';
  else if (email.includes('staff')) authAccount = 'staff';
  else authAccount = 'student';
  currentRole = authAccount;
  startSession();
}

function quickLogin(role) {
  authAccount = role;
  currentRole = role;
  startSession();
}

function startSession() {
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  const u = users[authAccount];
  document.getElementById('sidebarAvatar').textContent = u.avatar;
  document.getElementById('sidebarName').textContent = u.name;
  document.getElementById('sidebarEmail').textContent = u.email;
  document.getElementById('roleSwitcherWrap').classList.toggle('hidden', !u.canSwitch);
  updateRoleSwitcherUI();
  drillStudentId = null;
  currentPage = 'overview';
  renderNotifications();
  renderSidebar();
  navigate('overview');
}

function switchViewMode(mode) {
  currentRole = mode;
  drillStudentId = null;
  updateRoleSwitcherUI();
  renderSidebar();
  navigate('overview');
  showToast(`สลับเป็นมุมมอง: ${mode === 'advisor' ? 'อาจารย์ที่ปรึกษา' : 'เจ้าหน้าที่/แอดมิน'}`, 'dot-orange');
}

function updateRoleSwitcherUI() {
  const pill = document.getElementById('topRolePill');
  if (currentRole === 'student') pill.textContent = 'นิสิต';
  else if (currentRole === 'advisor') pill.textContent = 'มุมมอง: อาจารย์ที่ปรึกษา';
  else pill.textContent = 'มุมมอง: เจ้าหน้าที่/แอดมิน';

  const b1 = document.getElementById('swAdvisorBtn');
  const b2 = document.getElementById('swStaffBtn');
  if (b1 && b2) {
    b1.classList.toggle('active', currentRole === 'advisor');
    b2.classList.toggle('active', currentRole === 'staff');
  }
}

function logout() {
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('loginScreen').classList.remove('hidden');
  document.getElementById('notifDropdown').classList.add('hidden');
}

function toggleSidebar(open) {
  document.getElementById('sidebar').classList.toggle('open', open);
  document.getElementById('sidebarBackdrop').classList.toggle('show', open);
}

function renderSidebar() {
  const nav = document.getElementById('sidebarNav');
  const pendingCount = submissions.filter(s => s.status === 'pending').length;
  const overdueStudents = studentsList.filter(st => {
    const list = submissions.filter(x => x.studentId === st.id);
    return list.some(x => x.status === 'revision' || x.status === 'not_submitted');
  }).length;

  let roleMenu = '';
  if (currentRole === 'student') {
    roleMenu = `
      <div>
        <div class="nav-group-title">สำหรับนิสิต</div>
        <div class="nav-list">
          <button class="nav-item" data-page="overview" onclick="navigate('overview')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
            <span>ภาพรวม</span>
          </button>
          <button class="nav-item" data-page="submissions" onclick="navigate('submissions')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg>
            <span>เอกสารที่ต้องส่ง</span>
            <span class="nav-badge">8</span>
          </button>
          <button class="nav-item" data-page="logbook" onclick="navigate('logbook')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
            <span>บันทึกการเข้าพบ</span>
          </button>
        </div>
      </div>
    `;
  } else if (currentRole === 'advisor') {
    roleMenu = `
      <div>
        <div class="nav-group-title">โหมดอาจารย์ที่ปรึกษา</div>
        <div class="nav-list">
          <button class="nav-item" data-page="overview" onclick="navigate('overview')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
            <span>แดชบอร์ด KPI & คิวตรวจ</span>
            ${pendingCount > 0 ? `<span class="nav-badge yellow">${pendingCount}</span>` : ''}
          </button>
          <button class="nav-item" data-page="advisees" onclick="drillStudentId=null;navigate('advisees')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            <span>นิสิตในที่ปรึกษา</span>
            <span class="nav-badge">${studentsList.length}</span>
          </button>
          <button class="nav-item" data-page="review" onclick="navigate('review')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg>
            <span>ตรวจเอกสาร (Split View)</span>
          </button>
        </div>
      </div>
    `;
  } else {
    roleMenu = `
      <div>
        <div class="nav-group-title">โหมดเจ้าหน้าที่ / แอดมินภาควิชา</div>
        <div class="nav-list">
          <button class="nav-item" data-page="overview" onclick="navigate('overview')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
            <span>ภาพรวมทั้งรายวิชา</span>
            ${overdueStudents > 0 ? `<span class="nav-badge red">${overdueStudents}</span>` : ''}
          </button>
          <button class="nav-item" data-page="users" onclick="navigate('users')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            <span>จัดการผู้ใช้ & จับคู่ที่ปรึกษา</span>
          </button>
          <button class="nav-item" data-page="system" onclick="navigate('system')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
            <span>ภาคเรียน / กำหนดส่ง / ประกาศ</span>
          </button>
          <button class="nav-item" data-page="exam" onclick="navigate('exam')">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            <span>ตารางสอบรวม & ศูนย์รายงาน</span>
          </button>
        </div>
      </div>
    `;
  }

  nav.innerHTML = `
    ${roleMenu}
    <div>
      <div class="nav-group-title">หมวดเอกสารกลาง</div>
      <div class="nav-list">
        <button class="nav-item" data-page="central" onclick="navigate('central')">
          <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>
          <span>เอกสารกลางวิชาสัมมนา</span>
          <span class="nav-badge">${centralDocs.length}</span>
        </button>
      </div>
    </div>
    <div>
      <div class="nav-group-title">หมวดทั่วไป</div>
      <div class="nav-list">
        <button class="nav-item" data-page="calendar" onclick="navigate('calendar')">
          <svg class="icon icon-sm" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          <span>ปฏิทินรายวิชา</span>
        </button>
        <button class="nav-item" data-page="profile" onclick="navigate('profile')">
          <svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span>โปรไฟล์</span>
        </button>
      </div>
    </div>
  `;

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === currentPage);
  });
}

const pageTitles = {
  overview: 'ภาพรวม (Overview)',
  submissions: 'เอกสารที่ต้องส่ง (4 ช่วงเวลา)',
  logbook: 'บันทึกการเข้าพบ (Logbook)',
  advisees: 'นิสิตในที่ปรึกษา',
  review: 'ตรวจเอกสาร (Split View)',
  users: 'จัดการผู้ใช้ & จับคู่อาจารย์ที่ปรึกษา',
  system: 'จัดการภาคเรียน, กำหนดส่ง และประกาศ',
  exam: 'ตารางสอบรวม & ศูนย์ส่งออกรายงาน',
  central: 'เอกสารกลางวิชาสัมมนา',
  calendar: 'ปฏิทินรายวิชา',
  profile: 'โปรไฟล์ (Profile)'
};

function navigate(page) {
  currentPage = page;
  let title = pageTitles[page] || 'Seminar NU ver.5';
  if (page === 'overview') {
    if (currentRole === 'advisor') title = 'แดชบอร์ด KPI & คิวรอตรวจ';
    if (currentRole === 'staff') title = 'แดชบอร์ดภาพรวมทั้งรายวิชา (แอดมิน)';
  }
  document.getElementById('pageTitle').textContent = title;
  renderSidebar();
  toggleSidebar(false);
  renderPage();
}

function handleSearch(val) { searchTerm = val.trim().toLowerCase(); renderPage(); }
function toggleNotifications() { document.getElementById('notifDropdown').classList.toggle('hidden'); }

function renderNotifications() {
  const hasUnread = notifications.some(n => !n.read);
  document.getElementById('notifDot').classList.toggle('hidden', !hasUnread);
  document.getElementById('notifList').innerHTML = notifications.map(n => `
    <div class="notif-item ${n.read ? 'read' : ''}">
      <span class="dot-sm ${n.dot}"></span>
      <div>
        <div style="font-weight:600">${n.title}</div>
        <div style="color:var(--text-muted);font-size:11.5px;margin-top:2px">${n.desc}</div>
        <div style="color:var(--text-dim);font-size:10.5px;margin-top:4px">${n.time}</div>
      </div>
    </div>
  `).join('');
}

function markAllRead() { notifications.forEach(n => n.read = true); renderNotifications(); }

// Actions
function previewCentral(id) {
  const d = centralDocs.find(x => x.id === id);
  if (!d) return;
  document.getElementById('pvTitle').textContent = d.title;
  document.getElementById('pvSub').textContent = `${d.cat} • อัปเดต ${d.updated} • ${d.size}`;
  document.getElementById('pvExt').textContent = d.ext;
  document.getElementById('pvDocName').textContent = d.title;
  document.getElementById('pvDesc').textContent = d.desc;
  document.getElementById('pvFeedback').classList.add('hidden');
  document.getElementById('previewModal').classList.remove('hidden');
}

function previewStudentDoc(id) {
  const d = submissions.find(x => x.id === id);
  if (!d) return;
  const latest = d.versions.length ? d.versions[d.versions.length - 1] : null;
  document.getElementById('pvTitle').textContent = d.title;
  document.getElementById('pvSub').textContent = `ไฟล์: ${latest ? latest.file : '-'} • ส่งเมื่อ: ${formatDateThai(d.submittedAt)}`;
  document.getElementById('pvExt').textContent = 'PDF';
  document.getElementById('pvDocName').textContent = d.title;
  document.getElementById('pvDesc').textContent = `ตัวอย่างเอกสารสำหรับตรวจสอบความถูกต้องภายในระบบ`;
  const fb = document.getElementById('pvFeedback');
  if (d.feedback) {
    fb.textContent = `ความเห็นจากอาจารย์: ${d.feedback}`;
    fb.classList.remove('hidden');
  } else {
    fb.classList.add('hidden');
  }
  document.getElementById('previewModal').classList.remove('hidden');
}

function openUploadModal(id) {
  const d = submissions.find(x => x.id === id);
  if (!d) return;
  activeUploadSubId = id;
  document.getElementById('upDocName').textContent = d.title;
  document.getElementById('upFileInput').value = '';
  document.getElementById('uploadModal').classList.remove('hidden');
}

function confirmUpload() {
  const d = submissions.find(x => x.id === activeUploadSubId);
  if (!d) return;
  const fi = document.getElementById('upFileInput');
  const vNum = d.versions.length + 1;
  const fname = fi.files && fi.files[0] ? fi.files[0].name : `${d.id}_${d.studentId}_v${vNum}.pdf`;
  const nowIso = new Date().toISOString().slice(0, 16);
  d.versions.push({ v: `v${vNum}`, file: fname, date: nowIso });
  d.submittedAt = nowIso;
  d.status = 'pending';
  closeModal('uploadModal');
  pushNotif(`ส่งเอกสารใหม่: ${d.title}`, `${getStudentName(d.studentId)} อัปโหลด ${fname}`, 'dot-yellow');
  renderSidebar();
  renderPage();
  showToast('อัปโหลดสำเร็จ สถานะเปลี่ยนเป็น "รอตรวจ"', 'dot-yellow');
}

function openReviewModal(subId) {
  selectedReviewSubId = subId;
  const sub = submissions.find(s => s.id === subId);
  if (!sub) return;
  const st = studentsList.find(x => x.id === sub.studentId);
  document.getElementById('rvModalTitle').textContent = sub.title;
  document.getElementById('rvModalSub').textContent = `${st.name} (${st.id}) • หัวข้อ: ${st.topic}`;
  document.getElementById('rvModalBody').innerHTML = buildReviewSplitHTML(sub, true);
  document.getElementById('reviewModal').classList.remove('hidden');
}

function buildReviewSplitHTML(sub, inModal) {
  const st = studentsList.find(x => x.id === sub.studentId);
  const p = phases.find(x => x.key === sub.phase);
  const latest = sub.versions.length ? sub.versions[sub.versions.length - 1] : null;
  return `
    <div class="review-split">
      <div class="pdf-viewer-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="font-size:12px;font-weight:600;color:var(--orange)">Simulated PDF Preview</span>
          <span class="tag">${latest ? latest.file : 'ยังไม่มีไฟล์'}</span>
        </div>
        <div class="pdf-paper">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border);padding-bottom:10px">
            <span style="font-size:12px;color:var(--text-muted)">ภาควิชาคณิตศาสตร์ มหาวิทยาลัยนเรศวร</span>
            <span class="tag tag-orange">PDF</span>
          </div>
          <h4 style="font-size:15px;font-weight:600">${sub.title}</h4>
          <p style="font-size:12px;color:var(--text-muted)">ผู้จัดทำ: ${st.name} (${st.id}) • หัวข้อ: ${st.topic}</p>
          <div style="display:flex;flex-direction:column;gap:9px;margin-top:6px">
            <div class="pdf-line" style="width:100%"></div>
            <div class="pdf-line" style="width:94%"></div>
            <div class="pdf-line" style="width:88%"></div>
            <div class="pdf-line" style="width:76%"></div>
          </div>
          <div style="margin-top:auto;padding-top:12px;border-top:1px solid var(--border);font-size:11px;color:var(--text-dim)">
            ส่งเมื่อ: ${formatDateThai(sub.submittedAt)} • กำหนดส่ง: ${formatDateThai(p.deadline)}
          </div>
        </div>
      </div>

      <div class="review-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          ${statusBadge(sub.status)}
          ${timingBadge(sub)}
        </div>
        <div>
          <label class="form-label">ประวัติเวอร์ชันไฟล์ (Version History)</label>
          <select class="select">
            ${sub.versions.length
              ? sub.versions.slice().reverse().map(v => `<option>${v.v} — ${v.file} (${formatDateThai(v.date)})</option>`).join('')
              : '<option>ยังไม่มีไฟล์</option>'}
          </select>
        </div>
        <div>
          <label class="form-label">กล่องคอมเมนต์ / ข้อเสนอแนะ</label>
          <textarea id="${inModal ? 'rvCommentModal' : 'rvCommentPage'}" class="textarea" rows="5" placeholder="ระบุข้อเสนอแนะหรือจุดที่ต้องแก้ไข...">${sub.feedback || ''}</textarea>
        </div>
        ${sub.status === 'approved' ? `<div class="approved-note">อนุมัติแล้วและแก้ไขไม่ได้</div>` : ''}
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:auto">
          <button class="btn btn-green-solid btn-block" onclick="submitDecision('${sub.id}', 'approved', ${inModal})">อนุมัติเอกสาร</button>
          <button class="btn btn-red-solid btn-block" onclick="submitDecision('${sub.id}', 'revision', ${inModal})">ส่งกลับแก้ไข</button>
        </div>
      </div>
    </div>
  `;
}

function submitDecision(subId, newStatus, inModal) {
  const sub = submissions.find(s => s.id === subId);
  if (!sub) return;
  const el = document.getElementById(inModal ? 'rvCommentModal' : 'rvCommentPage');
  const note = el ? el.value.trim() : '';
  sub.status = newStatus;
  sub.feedback = note || (newStatus === 'approved' ? 'เอกสารผ่านเกณฑ์ อนุมัติเรียบร้อย' : 'กรุณาแก้ไขตามข้อเสนอแนะ');
  if (inModal) closeModal('reviewModal');
  pushNotif(
    newStatus === 'approved' ? `อนุมัติเอกสาร: ${sub.title}` : `ส่งกลับแก้ไข: ${sub.title}`,
    `${getStudentName(sub.studentId)} — ${sub.feedback}`,
    newStatus === 'approved' ? 'dot-green' : 'dot-red'
  );
  renderSidebar();
  renderPage();
  showToast(newStatus === 'approved' ? 'อนุมัติเอกสารแล้ว' : 'ส่งกลับแก้ไขแล้ว', newStatus === 'approved' ? 'dot-green' : 'dot-red');
}

function confirmAddCentral(e) {
  e.preventDefault();
  const title = document.getElementById('newCentralTitle').value.trim();
  const cat = document.getElementById('newCentralCat').value;
  const ext = document.getElementById('newCentralExt').value;
  if (!title) return;
  centralDocs.unshift({
    id: 'c' + Date.now(), code: 'NEW', title, cat, ext,
    size: '420 KB', updated: '22 ธ.ค. 2569',
    desc: 'เอกสารกลางที่เพิ่มโดยอาจารย์/เจ้าหน้าที่ภาควิชาคณิตศาสตร์'
  });
  closeModal('addCentralModal');
  pushNotif(`เพิ่มเอกสารกลางใหม่: ${title}`, `${cat} (${ext})`, 'dot-orange');
  renderSidebar();
  renderPage();
  showToast('เพิ่มเอกสารกลางเรียบร้อยแล้ว', 'dot-green');
}

// Admin Actions
function confirmAddStudent(e) {
  e.preventDefault();
  const id = document.getElementById('newStuId').value.trim();
  const name = document.getElementById('newStuName').value.trim();
  const email = document.getElementById('newStuEmail').value.trim();
  const advisor = document.getElementById('newStuAdvisor').value;
  if (!email.endsWith('@nu.ac.th')) {
    showToast('ต้องใช้อีเมล @nu.ac.th เท่านั้น', 'dot-red');
    return;
  }
  studentsList.push({ id, name, email, advisor, topic: 'ยังไม่ระบุหัวข้อสัมมนา' });
  committees.push({ id: 'cm' + Date.now(), studentId: id, member: 'ยังไม่ระบุ', examDate: 'ยังไม่กำหนด', room: '-', confirmed: false });
  closeModal('addUserModal');
  renderPage();
  showToast(`เพิ่มบัญชีนิสิต ${name} เรียบร้อยแล้ว`, 'dot-green');
}

function updateStudentAdvisor(stuId, advisorName) {
  const s = studentsList.find(x => x.id === stuId);
  if (!s) return;
  s.advisor = advisorName;
  showToast(`เปลี่ยนอาจารย์ที่ปรึกษาของ ${s.name} เป็น ${advisorName}`, 'dot-green');
}

function deleteStudent(stuId) {
  studentsList = studentsList.filter(x => x.id !== stuId);
  renderSidebar();
  renderPage();
  showToast('ลบบัญชีนิสิตออกจากภาคเรียนนี้แล้ว', 'dot-red');
}

function setActiveTerm(termId) {
  academicTerms.forEach(t => {
    t.active = t.id === termId;
    t.archived = t.id !== termId;
  });
  document.getElementById('sidebarTermText').textContent = `ภาคเรียนที่ ${termId}`;
  renderPage();
  showToast(`เปิดใช้งานภาคเรียนที่ ${termId} แล้ว`, 'dot-green');
}

function saveDeadline(key) {
  const p = phases.find(x => x.key === key);
  if (!p) return;
  p.deadline = document.getElementById(`dl_${key}`).value;
  p.allowLate = document.getElementById(`late_${key}`).checked;
  renderPage();
  showToast(`บันทึกกำหนดส่ง ${p.title} แล้ว`, 'dot-green');
}

function sendAnnouncement(e) {
  e.preventDefault();
  const title = document.getElementById('annTitle').value.trim();
  const audience = document.getElementById('annAudience').value;
  const body = document.getElementById('annBody').value.trim();
  if (!title) return;
  announcements.unshift({ id: 'a' + Date.now(), title, audience, date: '22 ธ.ค. 2569', body });
  pushNotif(`ประกาศใหม่ (${audience}): ${title}`, body, 'dot-orange');
  renderPage();
  showToast(`ส่งประกาศไปยัง "${audience}" เรียบร้อยแล้ว`, 'dot-green');
}

function confirmCommittee(id) {
  const c = committees.find(x => x.id === id);
  if (!c) return;
  c.member = document.getElementById(`cm_mem_${id}`).value.trim() || c.member;
  c.examDate = document.getElementById(`cm_dt_${id}`).value.trim() || c.examDate;
  c.room = document.getElementById(`cm_rm_${id}`).value.trim() || c.room;
  c.confirmed = true;
  renderPage();
  showToast(`บันทึกตารางสอบของ ${getStudentName(c.studentId)} แล้ว`, 'dot-green');
}

function addStudentLog(e) {
  e.preventDefault();
  const text = document.getElementById('stuLogInput').value.trim();
  if (!text) return;
  logbooks.unshift({
    id: 'l' + Date.now(),
    studentId: '66310199',
    week: `สัปดาห์ที่ ${logbooks.filter(x => x.studentId === '66310199').length + 1}`,
    date: '22 ธ.ค. 2569',
    summary: text,
    checked: false
  });
  renderPage();
  showToast('บันทึกการเข้าพบเรียบร้อยแล้ว', 'dot-green');
}

function exportCSV(type = 'summary') {
  let filename = 'seminar_nu_summary.csv';
  let header = ['รหัสนิสิต', 'ชื่อ-สกุล', 'อีเมล', 'อาจารย์ที่ปรึกษา', 'อนุมัติแล้ว', 'รอตรวจ', 'ต้องแก้ไข', 'ยังไม่ส่ง'];
  let rows = studentsList.map(s => {
    const list = submissions.filter(x => x.studentId === s.id);
    return [
      s.id, `"${s.name}"`, s.email, `"${s.advisor}"`,
      list.filter(x => x.status === 'approved').length,
      list.filter(x => x.status === 'pending').length,
      list.filter(x => x.status === 'revision').length,
      list.filter(x => x.status === 'not_submitted').length
    ].join(',');
  });

  if (type === 'exam') {
    filename = 'seminar_nu_exam_schedule.csv';
    header = ['รหัสนิสิต', 'ชื่อ-สกุล', 'กรรมการสอบ', 'วันเวลาสอบ', 'ห้องสอบ', 'สถานะ'];
    rows = committees.map(c => [
      c.studentId, `"${getStudentName(c.studentId)}"`, `"${c.member}"`, `"${c.examDate}"`, c.room, c.confirmed ? 'ยืนยันแล้ว' : 'รอยืนยัน'
    ].join(','));
  }

  const csv = '\uFEFF' + header.join(',') + '\n' + rows.join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`ส่งออกไฟล์ ${filename} เรียบร้อยแล้ว`, 'dot-green');
}

// Page Renderer
function renderPage() {
  const main = document.getElementById('mainContent');

  if (currentPage === 'overview') {
    if (currentRole === 'student') {
      const mySubs = submissions.filter(s => s.studentId === '66310199');
      const approved = mySubs.filter(s => s.status === 'approved').length;
      const pending = mySubs.filter(s => s.status === 'pending').length;
      const revision = mySubs.filter(s => s.status === 'revision').length;
      const notSub = mySubs.filter(s => s.status === 'not_submitted').length;
      const pct = Math.round((approved / mySubs.length) * 100);

      main.innerHTML = `
        <div class="stack">
          <div class="card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px">
              <span class="tag tag-orange">วิชาสัมมนาทางคณิตศาสตร์ • 2/2569</span>
              <span style="font-size:12px;color:var(--text-dim)">รหัสนิสิต: 66310199</span>
            </div>
            <h2 style="font-size:18px;font-weight:700;line-height:1.4">ตัวแบบทางคณิตศาสตร์และการเรียนรู้ของเครื่องสำหรับการพยากรณ์คุณภาพอากาศ</h2>
            <p style="font-size:12.5px;color:var(--text-muted);margin-top:4px">อาจารย์ที่ปรึกษา: ผศ.ดร.สมชาย ใจดี • ผู้จัดทำ: ธนารีย์ ขัตติยะลา</p>
            <div style="margin-top:16px">
              <div style="display:flex;justify-content:space-between;font-size:12px">
                <span style="color:var(--text-muted)">ความคืบหน้าเอกสารที่ต้องส่ง (อนุมัติแล้ว ${approved}/8 รายการ)</span>
                <span style="color:var(--orange);font-weight:700">${pct}%</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          </div>

          <div class="grid-4">
            <div class="stat-card"><div><div class="stat-label">อนุมัติแล้ว</div><div class="stat-val" style="color:#34d399">${approved}</div></div></div>
            <div class="stat-card"><div><div class="stat-label">รอตรวจ</div><div class="stat-val" style="color:#facc15">${pending}</div></div></div>
            <div class="stat-card"><div><div class="stat-label">ต้องแก้ไข</div><div class="stat-val" style="color:#fb7185">${revision}</div></div></div>
            <div class="stat-card"><div><div class="stat-label">ยังไม่ส่ง</div><div class="stat-val" style="color:var(--text-muted)">${notSub}</div></div></div>
          </div>

          <div class="grid-2">
            <div class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">เอกสารกลางวิชาสัมมนา</h2>
                  <p class="card-sub">แบบฟอร์ม สม.01–สม.04, คู่มือ และเทมเพลต</p>
                </div>
                <button class="btn btn-secondary btn-sm" onclick="navigate('central')">ดูทั้งหมด (${centralDocs.length})</button>
              </div>
              <div class="stack" style="gap:10px">
                ${centralDocs.slice(0, 4).map(d => `
                  <div style="padding:12px 14px;background:var(--bg-main);border:1px solid var(--border);border-radius:10px;display:flex;align-items:center;justify-content:space-between;gap:10px">
                    <span style="font-size:13px;font-weight:500">${d.title}</span>
                    <button class="btn btn-secondary btn-sm" onclick="previewCentral('${d.id}')">เปิด</button>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <div>
                  <h2 class="card-title">เอกสารที่ต้องส่ง (4 ช่วงเวลา)</h2>
                  <p class="card-sub">อัปโหลดไฟล์ PDF และติดตามสถานะ</p>
                </div>
                <button class="btn btn-orange btn-sm" onclick="navigate('submissions')">จัดการเอกสาร</button>
              </div>
              <div class="stack" style="gap:10px">
                ${phases.map(p => {
                  const items = mySubs.filter(s => s.phase === p.key);
                  const done = items.filter(s => s.status === 'approved').length;
                  return `
                    <div style="padding:12px 14px;background:var(--bg-main);border:1px solid var(--border);border-radius:10px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer" onclick="subPhaseFilter='${p.key}';navigate('submissions')">
                      <div>
                        <div style="font-size:13px;font-weight:600">${p.title}</div>
                        <div style="font-size:11.5px;color:var(--text-dim);margin-top:2px">${p.desc}</div>
                      </div>
                      <span class="tag ${done === items.length ? 'tag-orange' : ''}">${done}/${items.length}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (currentRole === 'advisor') {
      const pendingDocs = submissions.filter(s => s.status === 'pending').sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt));
      const revisionCount = submissions.filter(s => s.status === 'revision').length;
      const completedCount = studentsList.filter(st => submissions.filter(x => x.studentId === st.id).every(x => x.status === 'approved')).length;
      const filteredQueue = pendingDocs.filter(s => !searchTerm || s.title.toLowerCase().includes(searchTerm) || getStudentName(s.studentId).toLowerCase().includes(searchTerm));

      main.innerHTML = `
        <div class="stack">
          <div class="grid-4">
            <div class="stat-card"><div><div class="stat-label">นิสิตในที่ปรึกษา</div><div class="stat-val">${studentsList.length}</div></div></div>
            <div class="stat-card"><div><div class="stat-label">รอตรวจ</div><div class="stat-val" style="color:#facc15">${pendingDocs.length}</div></div></div>
            <div class="stat-card"><div><div class="stat-label">ต้องแก้ไข</div><div class="stat-val" style="color:#fb7185">${revisionCount}</div></div></div>
            <div class="stat-card"><div><div class="stat-label">ส่งครบแล้ว</div><div class="stat-val" style="color:#34d399">${completedCount}</div></div></div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">คิวรอตรวจ (Pending Queue)</h2>
                <p class="card-sub">จัดเรียงตามวันที่ส่ง กดปุ่มตรวจงานเพื่อเปิด Split View ได้ทันที</p>
              </div>
            </div>
            ${filteredQueue.length === 0 ? `<div style="padding:28px;text-align:center;color:var(--text-muted);font-size:13px">ไม่มีเอกสารค้างตรวจ</div>` : `
              <div class="table-wrap">
                <table>
                  <thead><tr><th>นิสิต</th><th>เอกสาร</th><th>วันที่ส่ง</th><th>กำหนดส่ง</th><th>สถานะ</th><th>ดำเนินการ</th></tr></thead>
                  <tbody>
                    ${filteredQueue.map(s => `
                      <tr>
                        <td><div style="font-weight:600">${getStudentName(s.studentId)}</div><div style="font-size:11px;color:var(--text-dim)">${s.studentId}</div></td>
                        <td>${s.title}</td>
                        <td style="color:var(--text-muted);white-space:nowrap">${formatDateThai(s.submittedAt)}</td>
                        <td>${timingBadge(s)}</td>
                        <td>${statusBadge(s.status)}</td>
                        <td><button class="btn btn-orange btn-sm" onclick="openReviewModal('${s.id}')">ตรวจงาน</button></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `}
          </div>
        </div>
      `;
    } else {
      // Staff / Admin Course-wide Overview
      const phaseStats = phases.map(p => {
        const docs = submissions.filter(s => s.phase === p.key);
        const done = docs.filter(s => s.status === 'approved').length;
        const pct = docs.length ? Math.round((done / docs.length) * 100) : 0;
        return { ...p, done, total: docs.length, pct };
      });
      const pendingOrMissing = studentsList.map(st => {
        const list = submissions.filter(x => x.studentId === st.id);
        const missing = list.filter(x => x.status === 'not_submitted').length;
        const rev = list.filter(x => x.status === 'revision').length;
        return { ...st, missing, rev };
      }).filter(st => st.missing > 0 || st.rev > 0);

      main.innerHTML = `
        <div class="stack">
          <div class="grid-4">
            <div class="stat-card"><div><div class="stat-label">นิสิตทั้งหมดในรายวิชา</div><div class="stat-val">${studentsList.length}</div></div></div>
            <div class="stat-card"><div><div class="stat-label">อาจารย์ที่ปรึกษา</div><div class="stat-val" style="color:var(--orange)">${advisorDirectory.length}</div></div></div>
            <div class="stat-card"><div><div class="stat-label">นิสิตค้างส่ง / ต้องแก้ไข</div><div class="stat-val" style="color:#fb7185">${pendingOrMissing.length}</div></div></div>
            <div class="stat-card"><div><div class="stat-label">ภาคเรียนปัจจุบัน</div><div class="stat-val" style="font-size:18px;color:#34d399">2/2569</div></div></div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">สถิติการส่งเอกสารแยกตามช่วงเวลา (ทั้ง 4 ช่วง)</h2>
                <p class="card-sub">สรุปภาพรวมทุกกลุ่มการเรียนในรายวิชาสัมมนา</p>
              </div>
              <button class="btn btn-orange btn-sm" onclick="exportCSV('summary')">Export รายงานสรุป CSV</button>
            </div>
            <div class="grid-2">
              ${phaseStats.map(p => `
                <div style="padding:14px;background:var(--bg-main);border:1px solid var(--border);border-radius:12px">
                  <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600">
                    <span>${p.title}</span>
                    <span style="color:var(--orange)">${p.pct}%</span>
                  </div>
                  <div style="font-size:11.5px;color:var(--text-dim);margin-top:2px">อนุมัติแล้ว ${p.done}/${p.total} รายการ</div>
                  <div class="progress-track"><div class="progress-fill ${p.pct === 100 ? 'green' : ''}" style="width:${p.pct}%"></div></div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <h2 class="card-title">รายชื่อนิสิตที่ยังไม่ส่ง / เกินกำหนด / ต้องแก้ไข</h2>
                <p class="card-sub">หน้ากรองพิเศษเพื่อติดตามหรือส่งอีเมลแจ้งเตือนนิสิต</p>
              </div>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>รหัสนิสิต</th><th>ชื่อ-สกุล</th><th>อาจารย์ที่ปรึกษา</th><th>ค้างส่ง</th><th>ต้องแก้ไข</th><th>ติดตาม</th></tr></thead>
                <tbody>
                  ${pendingOrMissing.map(st => `
                    <tr>
                      <td>${st.id}</td>
                      <td style="font-weight:600">${st.name}</td>
                      <td style="color:var(--text-muted)">${st.advisor}</td>
                      <td><span class="badge badge-not_submitted">${st.missing} รายการ</span></td>
                      <td><span class="badge ${st.rev > 0 ? 'badge-revision' : 'badge-approved'}">${st.rev} รายการ</span></td>
                      <td><button class="btn btn-secondary btn-sm" onclick="showToast('ส่งอีเมลแจ้งเตือนไปยัง ${st.email} แล้ว','dot-orange')">ส่งแจ้งเตือน</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }
  }

  // Staff Page 2: User & Role Management
  else if (currentPage === 'users') {
    main.innerHTML = `
      <div class="stack">
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">จัดการรายชื่อนิสิต & จับคู่อาจารย์ที่ปรึกษา</h2>
              <p class="card-sub">เพิ่ม ลบ แก้ไขบัญชี @nu.ac.th หรือเปลี่ยนอาจารย์ที่ปรึกษาได้ทันที</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn btn-secondary btn-sm" onclick="showToast('นำเข้าข้อมูลนิสิตจากไฟล์ CSV สำเร็จ (ตัวอย่าง)','dot-green')">นำเข้า CSV / Excel</button>
              <button class="btn btn-orange btn-sm" onclick="document.getElementById('addUserModal').classList.remove('hidden')">+ เพิ่มนิสิต</button>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>รหัสนิสิต</th><th>ชื่อ-สกุล</th><th>อีเมล (@nu.ac.th)</th><th>อาจารย์ที่ปรึกษา</th><th>จัดการ</th></tr></thead>
              <tbody>
                ${studentsList.map(s => `
                  <tr>
                    <td>${s.id}</td>
                    <td style="font-weight:600">${s.name}</td>
                    <td style="color:var(--text-muted)">${s.email}</td>
                    <td>
                      <select class="select" style="padding:5px 8px;font-size:12px" onchange="updateStudentAdvisor('${s.id}', this.value)">
                        ${advisorDirectory.map(a => `<option value="${a.name}" ${s.advisor === a.name ? 'selected' : ''}>${a.name}</option>`).join('')}
                      </select>
                    </td>
                    <td><button class="btn btn-red-soft btn-sm" onclick="deleteStudent('${s.id}')">ลบ</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title" style="margin-bottom:12px">รายชื่ออาจารย์ที่ปรึกษาและสิทธิ์ผู้ดูแลระบบ</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>รหัส</th><th>ชื่อ-สกุล</th><th>อีเมล</th><th>บทบาท / สิทธิ์</th></tr></thead>
              <tbody>
                ${advisorDirectory.map(a => `
                  <tr>
                    <td>${a.id}</td>
                    <td style="font-weight:600">${a.name}</td>
                    <td style="color:var(--text-muted)">${a.email}</td>
                    <td><span class="tag tag-orange">${a.role}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // Staff Page 3: Academic Terms, Deadlines & Announcements
  else if (currentPage === 'system') {
    main.innerHTML = `
      <div class="stack">
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">จัดการภาคการศึกษา (Academic Term & Archive)</h2>
              <p class="card-sub">เปิด/ปิดภาคเรียน และเก็บข้อมูลภาคเรียนเก่าไว้เป็นคลังย้อนหลัง</p>
            </div>
          </div>
          <div class="grid-3">
            ${academicTerms.map(t => `
              <div style="padding:14px;background:var(--bg-main);border:1px solid ${t.active ? 'var(--orange-border)' : 'var(--border)'};border-radius:12px;display:flex;flex-direction:column;gap:8px">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong style="font-size:14px">${t.name}</strong>
                  <span class="badge ${t.active ? 'badge-approved' : 'badge-not_submitted'}">${t.active ? 'กำลังเปิดใช้' : 'คลังย้อนหลัง'}</span>
                </div>
                <div style="font-size:12px;color:var(--text-dim)">จำนวนนิสิต: ${t.count} คน</div>
                ${!t.active ? `<button class="btn btn-secondary btn-sm" onclick="setActiveTerm('${t.id}')">เปิดใช้งานภาคเรียนนี้</button>` : `<span style="font-size:11px;color:var(--green)">ใช้งานอยู่ปัจจุบัน</span>`}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <h2 class="card-title" style="margin-bottom:12px">กำหนดส่งเอกสารกลางทั้งรายวิชา (Master Deadlines)</h2>
          <div class="stack" style="gap:10px">
            ${phases.map(p => `
              <div style="padding:14px;border-radius:12px;background:var(--bg-main);border:1px solid var(--border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
                <div>
                  <div style="font-size:13.5px;font-weight:600">${p.title}</div>
                  <div style="font-size:11.5px;color:var(--text-dim)">${p.desc}</div>
                </div>
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">
                  <input id="dl_${p.key}" type="datetime-local" class="input" style="width:auto" value="${p.deadline}" />
                  <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-muted)">
                    <span class="switch"><input id="late_${p.key}" type="checkbox" ${p.allowLate ? 'checked' : ''} /><span class="slider"></span></span>
                    <span>${p.allowLate ? 'อนุญาตส่งช้า' : 'ล็อกไม่ให้ส่ง'}</span>
                  </label>
                  <button class="btn btn-orange btn-sm" onclick="saveDeadline(${p.key})">บันทึก</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card">
          <h2 class="card-title" style="margin-bottom:12px">ประกาศและแจ้งเตือนกลางภาควิชา (Announcements)</h2>
          <form onsubmit="sendAnnouncement(event)" class="stack" style="gap:10px;margin-bottom:16px">
            <div style="display:grid;grid-template-columns:2fr 1fr;gap:10px">
              <input id="annTitle" class="input" required placeholder="หัวข้อประกาศ เช่น เลื่อนกำหนดส่งร่างเล่มรายงาน..." />
              <select id="annAudience" class="select">
                <option value="ทุกคน">ส่งถึง: ทุกคน</option>
                <option value="เฉพาะนิสิต">ส่งถึง: เฉพาะนิสิต</option>
                <option value="เฉพาะอาจารย์">ส่งถึง: เฉพาะอาจารย์</option>
              </select>
            </div>
            <textarea id="annBody" class="textarea" rows="2" placeholder="รายละเอียดประกาศ..."></textarea>
            <div><button type="submit" class="btn btn-orange btn-sm">เผยแพร่ประกาศ & ส่งแจ้งเตือน</button></div>
          </form>
          <div class="stack" style="gap:8px">
            ${announcements.map(a => `
              <div style="padding:12px;background:var(--bg-main);border:1px solid var(--border);border-radius:10px">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                  <strong style="font-size:13px">${a.title}</strong>
                  <span class="tag tag-orange">${a.audience}</span>
                </div>
                <p style="font-size:12px;color:var(--text-muted)">${a.body}</p>
                <div style="font-size:11px;color:var(--text-dim);margin-top:4px">${a.date}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Staff Page 4: Master Exam Schedule & Report Center
  else if (currentPage === 'exam') {
    main.innerHTML = `
      <div class="stack">
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">ตารางสอบรวมของภาควิชา (Master Exam Schedule)</h2>
              <p class="card-sub">รวบรวมวัน เวลา ห้องสอบ และรายชื่อกรรมการของนิสิตทุกคนไว้ในตารางเดียว</p>
            </div>
            <button class="btn btn-orange btn-sm" onclick="exportCSV('exam')">Export ตารางสอบ CSV</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>นิสิต</th><th>กรรมการสอบ</th><th>วันเวลาสอบ</th><th>ห้องสอบ</th><th>สถานะ</th><th>บันทึก</th></tr></thead>
              <tbody>
                ${committees.map(c => `
                  <tr>
                    <td style="font-weight:600;white-space:nowrap">${getStudentName(c.studentId)}</td>
                    <td><input id="cm_mem_${c.id}" class="input" style="padding:5px 8px;font-size:12px" value="${c.member}" /></td>
                    <td><input id="cm_dt_${c.id}" class="input" style="padding:5px 8px;font-size:12px" value="${c.examDate}" /></td>
                    <td><input id="cm_rm_${c.id}" class="input" style="padding:5px 8px;font-size:12px;width:90px" value="${c.room}" /></td>
                    <td><span class="badge ${c.confirmed ? 'badge-approved' : 'badge-pending'}">${c.confirmed ? 'ยืนยันแล้ว' : 'รอยืนยัน'}</span></td>
                    <td><button class="btn btn-secondary btn-sm" onclick="confirmCommittee('${c.id}')">บันทึก</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h2 class="card-title" style="margin-bottom:12px">ศูนย์ส่งออกรายงาน (Report Center)</h2>
          <div class="grid-3">
            <div style="padding:14px;background:var(--bg-main);border:1px solid var(--border);border-radius:12px;display:flex;flex-direction:column;gap:8px">
              <strong style="font-size:13.5px">สรุปความคืบหน้าทั้ง 8 รายการ</strong>
              <p style="font-size:12px;color:var(--text-muted)">ดาวน์โหลดตารางสรุปสถานะการส่งเอกสารของนิสิตทุกคนเป็น CSV</p>
              <button class="btn btn-orange btn-sm" onclick="exportCSV('summary')">ดาวน์โหลด CSV</button>
            </div>
            <div style="padding:14px;background:var(--bg-main);border:1px solid var(--border);border-radius:12px;display:flex;flex-direction:column;gap:8px">
              <strong style="font-size:13.5px">รายชื่อผู้มีสิทธิ์สอบ & ตารางสอบ</strong>
              <p style="font-size:12px;color:var(--text-muted)">ไฟล์ตารางสอบรวมและกรรมการสอบสำหรับประกาศหน้าบอร์ดภาค</p>
              <button class="btn btn-secondary btn-sm" onclick="exportCSV('exam')">ดาวน์โหลด CSV</button>
            </div>
            <div style="padding:14px;background:var(--bg-main);border:1px solid var(--border);border-radius:12px;display:flex;flex-direction:column;gap:8px">
              <strong style="font-size:13.5px">เอกสารสรุปส่งระดับคณะ</strong>
              <p style="font-size:12px;color:var(--text-muted)">รายงานภาพรวมภาคเรียนที่ 2/2569 สำหรับส่งคณะวิทยาศาสตร์</p>
              <button class="btn btn-secondary btn-sm" onclick="exportCSV('summary')">ดาวน์โหลด CSV</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  else if (currentPage === 'submissions') {
    const mySubs = submissions.filter(s => s.studentId === '66310199');
    main.innerHTML = `
      <div class="stack">
        <div class="chips">
          ${['ทั้งหมด', '1', '2', '3', '4'].map(k => `<button class="chip ${subPhaseFilter === k ? 'active' : ''}" onclick="subPhaseFilter='${k}';renderPage()">${k === 'ทั้งหมด' ? 'ทุกช่วงเวลา (8 รายการ)' : 'ช่วงที่ ' + k}</button>`).join('')}
        </div>
        ${phases.filter(p => subPhaseFilter === 'ทั้งหมด' || String(p.key) === subPhaseFilter).map(p => {
          const items = mySubs.filter(s => s.phase === p.key && (!searchTerm || s.title.toLowerCase().includes(searchTerm)));
          if (!items.length) return '';
          return `
            <div class="phase-block">
              <div class="phase-head">
                <div class="phase-title-wrap">
                  <div class="phase-num">${p.key}</div>
                  <div>
                    <div style="font-size:14px;font-weight:600">${p.title}</div>
                    <div style="font-size:11px;color:var(--text-dim)">กำหนดส่ง: ${formatDateThai(p.deadline)}</div>
                  </div>
                </div>
                <span class="tag">${items.filter(i => i.status === 'approved').length}/${items.length} อนุมัติแล้ว</span>
              </div>
              ${items.map(d => `
                <div class="doc-row">
                  <div class="doc-info">
                    <div class="doc-title-line">
                      <span class="doc-title">${d.title}</span>
                      ${statusBadge(d.status)}
                      ${timingBadge(d)}
                    </div>
                    <div class="doc-meta">ส่งล่าสุด: ${formatDateThai(d.submittedAt)} • เวอร์ชัน: ${d.versions.length}</div>
                    ${d.status === 'approved' ? `<div class="approved-note">อนุมัติแล้วและแก้ไขไม่ได้</div>` : ''}
                    ${d.feedback ? `<div class="doc-feedback">ความเห็นจากอาจารย์: ${d.feedback}</div>` : ''}
                  </div>
                  <div class="doc-actions">
                    ${d.status !== 'not_submitted' ? `<button class="btn btn-secondary btn-sm" onclick="previewStudentDoc('${d.id}')">ดูตัวอย่าง</button>` : ''}
                    ${(d.status === 'not_submitted' || d.status === 'revision') ? `<button class="btn btn-orange btn-sm" onclick="openUploadModal('${d.id}')">${d.status === 'revision' ? 'อัปโหลดแก้ไข' : 'อัปโหลด PDF'}</button>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  else if (currentPage === 'advisees') {
    if (drillStudentId) {
      const st = studentsList.find(s => s.id === drillStudentId);
      const list = submissions.filter(x => x.studentId === drillStudentId);
      const approved = list.filter(x => x.status === 'approved').length;

      main.innerHTML = `
        <div class="stack">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
            <button class="btn btn-secondary btn-sm" onclick="drillStudentId=null;renderPage()">← ย้อนกลับรายชื่อนิสิต</button>
            <span class="tag tag-orange">อนุมัติแล้ว ${approved}/8 รายการ</span>
          </div>
          <div class="card">
            <h2 style="font-size:18px;font-weight:700">${st.name} <span style="font-size:13px;color:var(--text-muted);font-weight:400">(${st.id})</span></h2>
            <p style="font-size:12.5px;color:var(--text-muted);margin-top:4px">${st.email} • หัวข้อ: ${st.topic}</p>
          </div>
          ${phases.map(p => {
            const items = list.filter(x => x.phase === p.key);
            return `
              <div class="phase-block">
                <div class="phase-head">
                  <div class="phase-title-wrap">
                    <div class="phase-num">${p.key}</div>
                    <div>
                      <div style="font-size:14px;font-weight:600">${p.title}</div>
                      <div style="font-size:11px;color:var(--text-dim)">กำหนดส่ง: ${formatDateThai(p.deadline)}</div>
                    </div>
                  </div>
                </div>
                ${items.map(d => `
                  <div class="doc-row">
                    <div class="doc-info">
                      <div class="doc-title-line">
                        <span class="doc-title">${d.title}</span>
                        ${statusBadge(d.status)}
                        ${timingBadge(d)}
                      </div>
                      <div class="doc-meta">ส่งล่าสุด: ${formatDateThai(d.submittedAt)} • เวอร์ชัน: ${d.versions.length}</div>
                      ${d.status === 'approved' ? `<div class="approved-note">อนุมัติแล้วและแก้ไขไม่ได้</div>` : ''}
                      ${d.feedback ? `<div class="doc-feedback">ความเห็น: ${d.feedback}</div>` : ''}
                    </div>
                    <div class="doc-actions">
                      ${d.status !== 'not_submitted' ? `<button class="btn btn-orange btn-sm" onclick="openReviewModal('${d.id}')">เปิดตรวจ (Split View)</button>` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      const filtered = studentsList.filter(s => !searchTerm || s.name.toLowerCase().includes(searchTerm) || s.id.includes(searchTerm));
      main.innerHTML = `
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">ตารางนิสิตในที่ปรึกษา (${filtered.length} คน)</h2>
              <p class="card-sub">คลิกที่แถวของนิสิตเพื่อเปิดหน้ารายละเอียดรายบุคคล (Drill-down)</p>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>รหัสนิสิต</th><th>ชื่อ-สกุล</th><th>หัวข้อสัมมนา</th><th>ความคืบหน้า</th><th>สถานะ</th></tr></thead>
              <tbody>
                ${filtered.map(s => {
                  const list = submissions.filter(x => x.studentId === s.id);
                  const app = list.filter(x => x.status === 'approved').length;
                  const pct = Math.round((app / 8) * 100);
                  const status = app === 8 ? 'approved' : list.some(x => x.status === 'revision') ? 'revision' : list.some(x => x.status === 'pending') ? 'pending' : 'not_submitted';
                  return `
                    <tr class="clickable" onclick="drillStudentId='${s.id}';renderPage()">
                      <td>${s.id}</td>
                      <td style="font-weight:600;white-space:nowrap">${s.name}</td>
                      <td style="color:var(--text-muted);max-width:300px">${s.topic}</td>
                      <td style="min-width:140px">
                        <div style="display:flex;justify-content:space-between;font-size:11px"><span>${app}/8</span><span style="color:var(--orange)">${pct}%</span></div>
                        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                      </td>
                      <td>${statusBadge(status)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
  }

  else if (currentPage === 'review') {
    const list = submissions.filter(s => s.status !== 'not_submitted');
    const active = list.find(s => s.id === selectedReviewSubId) || list.find(s => s.status === 'pending') || list[0];
    selectedReviewSubId = active ? active.id : null;
    main.innerHTML = `
      <div class="stack">
        <div class="card" style="padding:14px 18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
          <div>
            <div style="font-size:11px;color:var(--text-dim)">เลือกเอกสารเพื่อตรวจ</div>
            <div style="font-size:14px;font-weight:600">${active ? getStudentName(active.studentId) + ' — ' + active.title : '-'}</div>
          </div>
          <select class="select" style="width:auto;min-width:260px" onchange="selectedReviewSubId=this.value;renderPage()">
            ${list.map(r => `<option value="${r.id}" ${active && r.id === active.id ? 'selected' : ''}>${getStudentName(r.studentId)} | ${r.title}</option>`).join('')}
          </select>
        </div>
        ${active ? buildReviewSplitHTML(active, false) : ''}
      </div>
    `;
  }

  else if (currentPage === 'logbook') {
    const myLogs = logbooks.filter(l => l.studentId === '66310199');
    main.innerHTML = `
      <div class="stack">
        <form class="card" onsubmit="addStudentLog(event)" style="display:flex;flex-wrap:wrap;gap:10px">
          <input id="stuLogInput" class="input" style="flex:1;min-width:220px" required placeholder="บันทึกความก้าวหน้าการเข้าพบสัปดาห์นี้..." />
          <button type="submit" class="btn btn-orange">บันทึก</button>
        </form>
        ${myLogs.map(l => `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span style="font-size:13px;font-weight:600;color:var(--orange)">${l.week} • <span style="color:var(--text-dim);font-weight:400">${l.date}</span></span>
              <span class="badge ${l.checked ? 'badge-approved' : 'badge-pending'}">${l.checked ? 'ยืนยันแล้ว' : 'รอยืนยัน'}</span>
            </div>
            <p style="font-size:13.5px">${l.summary}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  else if (currentPage === 'central') {
    const cats = ['ทั้งหมด', 'แบบฟอร์ม', 'คู่มือและเกณฑ์', 'เทมเพลต'];
    const filtered = centralDocs.filter(d => (centralFilter === 'ทั้งหมด' || d.cat === centralFilter) && (!searchTerm || d.title.toLowerCase().includes(searchTerm)));
    main.innerHTML = `
      <div class="stack">
        <div class="card" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
          <div>
            <h2 class="card-title">เอกสารกลางวิชาสัมมนา</h2>
            <p class="card-sub">แบบฟอร์ม สม.01–สม.04, คู่มือการเขียนรายงาน, เทมเพลต LaTeX/Word, เทมเพลตสไลด์ และเกณฑ์การให้คะแนน</p>
          </div>
          ${currentRole === 'staff' ? `<button class="btn btn-orange btn-sm" onclick="document.getElementById('addCentralModal').classList.remove('hidden')">+ เพิ่มเอกสารกลาง</button>` : ''}
        </div>
        <div class="chips">
          ${cats.map(c => `<button class="chip ${centralFilter === c ? 'active' : ''}" onclick="centralFilter='${c}';renderPage()">${c}</button>`).join('')}
        </div>
        <div class="grid-3">
          ${filtered.map(d => `
            <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px">
              <div>
                <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px">
                  <span class="tag tag-orange">${d.code}</span>
                  <span class="tag">${d.ext}</span>
                </div>
                <h3 style="font-size:14px;font-weight:600">${d.title}</h3>
                <p style="font-size:12px;color:var(--text-muted);margin-top:6px">${d.desc}</p>
              </div>
              <div style="display:flex;gap:8px">
                <button class="btn btn-secondary btn-sm" style="flex:1" onclick="previewCentral('${d.id}')">ดูตัวอย่าง</button>
                <button class="btn btn-orange btn-sm" style="flex:1" onclick="showToast('กำลังดาวน์โหลด...','dot-green')">ดาวน์โหลด</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  else if (currentPage === 'calendar') {
    main.innerHTML = `
      <div class="card" style="padding:0;overflow:hidden">
        ${calendarItems.map(c => `
          <div class="doc-row">
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
              <span class="tag tag-orange" style="padding:5px 10px;font-weight:600">${c.date}</span>
              <span style="font-size:13.5px;font-weight:500">${c.title}</span>
            </div>
            <span class="tag">${c.phase}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  else if (currentPage === 'profile') {
    const u = users[authAccount];
    main.innerHTML = `
      <div class="card" style="max-width:540px">
        <div style="display:flex;align-items:center;gap:14px;padding-bottom:16px;border-bottom:1px solid var(--border);margin-bottom:16px">
          <div class="avatar-box" style="width:52px;height:52px;font-size:20px;border-radius:14px">${u.avatar}</div>
          <div>
            <h2 style="font-size:16px;font-weight:700">${u.name}</h2>
            <div style="font-size:12px;color:var(--orange)">${u.roleText} • ${u.id}</div>
            <div style="font-size:11.5px;color:var(--text-dim)">ภาควิชาคณิตศาสตร์ มหาวิทยาลัยนเรศวร</div>
          </div>
        </div>
        <div class="stack" style="gap:12px">
          <div><label class="form-label">อีเมลมหาวิทยาลัย (@nu.ac.th)</label><input class="input" value="${u.email}" disabled style="opacity:0.7" /></div>
          <div><label class="form-label">เบอร์โทรศัพท์</label><input id="profPhone" class="input" value="${u.phone}" /></div>
          <div><button class="btn btn-orange btn-sm" onclick="users[authAccount].phone=document.getElementById('profPhone').value;showToast('บันทึกข้อมูลโปรไฟล์แล้ว','dot-green')">บันทึกข้อมูล</button></div>
        </div>
      </div>
    `;
  }
}