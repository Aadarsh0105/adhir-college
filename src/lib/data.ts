export const IMAGES = {
  hero: "/f66599c1-59d9-4153-998b-55970eddcca4.jpg",
  library: "/f9eb2c9b-ddf1-4c55-a5a9-8423ab6a39f9.jpg",
  classroom: "/ec8681db-6bfa-4016-b444-3f0118cc3950.jpg",
  lab: "/2373e7a9-cf6b-40b1-8699-c7180ed5fc3d.jpg",
  campuslife: "/d6e87201-a909-4a5f-ab6b-345bf7d50121.jpg"
};

export const COLLEGE = {
  name: 'Adhir College of Education',
  short: 'Adhir College',
  location: 'Pattabukahuda, Nadia, West Bengal, India',
  email: 'admissions@adhircollege.ac.in',
  phone: '+91 98765 43210',
  hours: 'Mon – Sat · 9:30 AM – 5:00 PM'
};

export const STATS = [
{ label: 'Students Enrolled', value: 2400, suffix: '+' },
{ label: 'Expert Faculty', value: 48, suffix: '+' },
{ label: 'Years of Excellence', value: 18, suffix: '' },
{ label: 'Placement Assistance', value: 96, suffix: '%' }];


export const TRUST = [
{ title: 'NCTE Approved', desc: 'Recognised by the National Council for Teacher Education.' },
{ title: 'University Affiliated', desc: 'Affiliated to the State University of West Bengal.' },
{ title: 'Placement Support', desc: 'Dedicated cell with school & institutional tie-ups.' },
{ title: 'Smart Campus', desc: 'Digital classrooms, campus-wide Wi-Fi & ICT labs.' }];


export const WHY = [
{ title: 'Practice-First Pedagogy', desc: 'Classroom theory paired with real teaching internships from day one.', icon: 'GraduationCap' },
{ title: 'Mentored by Experts', desc: 'Learn from experienced educators, researchers and academic leaders.', icon: 'Users' },
{ title: 'Modern Facilities', desc: 'Psychology, science, ICT & computer labs plus a rich digital library.', icon: 'Building2' },
{ title: 'Career Launchpad', desc: 'Structured placement training, interviews and school partnerships.', icon: 'Rocket' },
{ title: 'Holistic Growth', desc: 'Clubs, cultural fests, sports and community outreach programmes.', icon: 'Sparkles' },
{ title: 'Inclusive & Affordable', desc: 'Merit scholarships and transparent, guided admissions support.', icon: 'HeartHandshake' }];


export type Course = {
  id: string;
  name: string;
  tag: string;
  duration: string;
  overview: string;
  eligibility: string;
  curriculum: string[];
  teaching: string;
  internship: string;
  careers: string[];
  accent: string;
};

export const COURSES: Course[] = [
{
  id: 'bed',
  name: 'B.Ed',
  tag: 'Bachelor of Education',
  duration: '2 Years · 4 Semesters',
  overview:
  'A comprehensive professional degree preparing graduates to become skilled, reflective secondary & higher-secondary school teachers.',
  eligibility: "Bachelor's degree with min. 50% marks (relaxation as per norms).",
  curriculum: [
  'Childhood & Growing Up',
  'Learning & Teaching',
  'Pedagogy of School Subjects',
  'Assessment for Learning',
  'ICT in Education',
  'Gender, School & Society'],

  teaching: 'Supervised micro-teaching, lesson planning workshops and demonstration classes.',
  internship: '16-week school internship with mentor teachers across partner schools.',
  careers: ['School Teacher', 'Academic Coordinator', 'Curriculum Designer', 'Education Researcher'],
  accent: '#6D28D9'
},
{
  id: 'deled',
  name: 'D.El.Ed',
  tag: 'Diploma in Elementary Education',
  duration: '2 Years · 4 Semesters',
  overview:
  'A foundational programme that equips aspiring primary teachers with child-centric pedagogy and classroom management skills.',
  eligibility: 'Higher Secondary (10+2) with min. 50% marks (relaxation as per norms).',
  curriculum: [
  'Child Development',
  'Contemporary Society',
  'Pedagogy of Language & Maths',
  'Environmental Studies',
  'Art & Aesthetics',
  'Health & Physical Education'],

  teaching: 'Activity-based teaching practice with primary-level lesson design.',
  internship: '12-week internship in elementary schools with structured feedback.',
  careers: ['Primary School Teacher', 'Early-Years Educator', 'Learning Facilitator', 'NGO Educator'],
  accent: '#2563EB'
}];


export const LEADERS = [
{ name: 'Dr. Ananya Sengupta', role: 'Principal', qual: 'Ph.D. in Education', initials: 'AS' },
{ name: 'Prof. Ratan Chakraborty', role: 'Vice Principal', qual: 'M.Ed., M.Phil.', initials: 'RC' },
{ name: 'Dr. Meera Das', role: 'Dean, Academics', qual: 'Ph.D. in Pedagogy', initials: 'MD' },
{ name: 'Mr. Subir Ghosh', role: 'Registrar', qual: 'MBA, M.A.', initials: 'SG' }];


export const ADMISSION_STEPS = [
{ title: 'Enquire & Explore', desc: 'Submit an enquiry or download the prospectus to review programmes.' },
{ title: 'Apply Online', desc: 'Complete the application form and upload required documents.' },
{ title: 'Counselling', desc: 'Attend a guidance session with our admissions team.' },
{ title: 'Confirm & Enrol', desc: 'Secure your seat and complete fee formalities to join.' }];


export const FACILITIES = [
{ name: 'Digital Library', img: 'library', desc: 'Thousands of titles, e-journals and quiet study zones with natural light.', points: ['20,000+ volumes', 'E-resources & journals', 'Reading commons'] },
{ name: 'Smart Classrooms', img: 'classroom', desc: 'Interactive boards and connected learning spaces for immersive teaching.', points: ['Interactive displays', 'Recorded lectures', 'Collaborative layout'] },
{ name: 'ICT & Computer Lab', img: 'lab', desc: 'High-spec systems for ICT pedagogy, coding and educational technology.', points: ['60+ workstations', 'High-speed internet', 'EdTech tools'] }];


export const AMENITIES = [
'Science Lab', 'Psychology Lab', 'Seminar Hall', 'Sports Ground',
'Campus Wi-Fi', 'Transport', 'Playground', 'Cafeteria'];


export const FACULTY = [
{ name: 'Dr. Ananya Sengupta', dept: 'Education', qual: 'Ph.D., NET', exp: '18 yrs', research: 'Inclusive Pedagogy', initials: 'AS', color: '#6D28D9' },
{ name: 'Prof. Ratan Chakraborty', dept: 'Pedagogy', qual: 'M.Ed., M.Phil.', exp: '15 yrs', research: 'Assessment Design', initials: 'RC', color: '#2563EB' },
{ name: 'Dr. Meera Das', dept: 'Psychology', qual: 'Ph.D.', exp: '12 yrs', research: 'Child Development', initials: 'MD', color: '#0EA5E9' },
{ name: 'Dr. Imran Khan', dept: 'Science Ed.', qual: 'Ph.D., NET', exp: '10 yrs', research: 'STEM Learning', initials: 'IK', color: '#10B981' },
{ name: 'Ms. Priya Nair', dept: 'Language', qual: 'M.A., B.Ed.', exp: '9 yrs', research: 'Literacy & Language', initials: 'PN', color: '#F59E0B' },
{ name: 'Mr. Arjun Roy', dept: 'ICT in Education', qual: 'M.Tech, M.Ed.', exp: '8 yrs', research: 'EdTech Integration', initials: 'AR', color: '#6D28D9' }];


export const CLUBS = [
{ name: 'Literary & Debate', icon: 'BookOpen' },
{ name: 'Cultural & Music', icon: 'Music' },
{ name: 'Sports & Athletics', icon: 'Trophy' },
{ name: 'Eco & Community', icon: 'Leaf' },
{ name: 'Tech & Innovation', icon: 'Cpu' },
{ name: 'Arts & Drama', icon: 'Palette' }];


export const NOTICES = [
{ date: '24 Jul 2026', tag: 'Admissions', title: 'B.Ed & D.El.Ed 2026–27 admissions now open', type: 'admission' },
{ date: '18 Jul 2026', tag: 'Scholarship', title: 'Merit scholarship applications close 30 August', type: 'scholarship' },
{ date: '10 Jul 2026', tag: 'Examination', title: 'Semester-II examination schedule published', type: 'exam' },
{ date: '02 Jul 2026', tag: 'Event', title: 'Annual Teacher Training Workshop — register now', type: 'event' },
{ date: '25 Jun 2026', tag: 'Download', title: 'Updated academic calendar 2026–27 available', type: 'download' }];


export const EVENTS = [
{ day: '12', month: 'Aug', title: 'Orientation & Welcome Week', place: 'Main Auditorium' },
{ day: '05', month: 'Sep', title: 'Teachers’ Day Celebration', place: 'Cultural Lawn' },
{ day: '19', month: 'Oct', title: 'Annual Cultural Fest — Utsav', place: 'Campus Grounds' },
{ day: '14', month: 'Nov', title: 'National Education Symposium', place: 'Seminar Hall' }];


export const PLACEMENT_STATS = [
{ label: 'Placement Assistance', value: 96, suffix: '%' },
{ label: 'Recruiting Schools', value: 40, suffix: '+' },
{ label: 'Highest Package', value: 6.5, suffix: ' LPA', decimals: 1 },
{ label: 'Training Hours', value: 120, suffix: '+' }];


export const RECRUITERS = ['DPS', 'Ryan Intl', 'Delhi Public', 'St. Xavier’s', 'Kendriya Vidyalaya', 'Amity', 'GD Goenka', 'Narayana'];

export const TESTIMONIALS = [
{ name: 'Riya Banerjee', course: 'B.Ed 2024', rating: 5, initials: 'RB', color: '#6D28D9', quote: 'The teaching internship gave me real classroom confidence. I was placed before I even graduated — the mentorship here is unmatched.' },
{ name: 'Sourav Mondal', course: 'D.El.Ed 2023', rating: 5, initials: 'SM', color: '#2563EB', quote: 'Adhir College feels like a family. The faculty genuinely invest in your growth, and the facilities rival far bigger universities.' },
{ name: 'Fatima Sheikh', course: 'B.Ed 2023', rating: 5, initials: 'FS', color: '#0EA5E9', quote: 'From the psychology lab to the placement cell, everything is designed to make you a better educator. Truly a premium experience.' },
{ name: 'Anirban Ghosh', course: 'B.Ed 2022', rating: 5, initials: 'AG', color: '#10B981', quote: 'The campus life, clubs and cultural fests made my two years unforgettable — all while preparing me for a real teaching career.' }];


export const ALUMNI = [
{ name: 'Debolina Roy', role: 'Head Teacher, DPS', year: '2019', initials: 'DR', color: '#6D28D9' },
{ name: 'Kaushik Sen', role: 'Academic Coordinator', year: '2018', initials: 'KS', color: '#2563EB' },
{ name: 'Nusrat Jahan', role: 'Curriculum Lead, NGO', year: '2020', initials: 'NJ', color: '#0EA5E9' }];


export const FAQS = [
{ q: 'What programmes does Adhir College offer?', a: 'We offer the two-year B.Ed (Bachelor of Education) and D.El.Ed (Diploma in Elementary Education) programmes, both approved by NCTE and affiliated to the State University.' },
{ q: 'What is the eligibility for admission?', a: "B.Ed requires a Bachelor's degree with at least 50% marks. D.El.Ed requires Higher Secondary (10+2) with at least 50% marks, with relaxations as per government norms." },
{ q: 'Are scholarships available?', a: 'Yes. Merit-based scholarships and government scheme assistance are available. Our admissions team helps eligible students through the entire process.' },
{ q: 'Does the college provide placement support?', a: 'Absolutely. Our dedicated Placement Cell offers interview training, career guidance and connects students with 40+ partner schools and institutions.' },
{ q: 'How do I apply for admission?', a: 'Submit an online enquiry or the application form, attend a counselling session, and confirm your seat. You can also download the prospectus for full details.' },
{ q: 'Are hostel and transport facilities available?', a: 'Campus transport is available across key routes. Please contact the admissions office for the latest facility and route details.' }];


export const NAV_LINKS = [
{ label: 'About', href: '#about' },
{ label: 'Courses', href: '#courses' },
{ label: 'Campus', href: '#facilities' },
{ label: 'Faculty', href: '#faculty' },
{ label: 'Placements', href: '#placement' }];