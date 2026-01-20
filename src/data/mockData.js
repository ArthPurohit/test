// ============================================
// EDUNEX - MOCK DATA & CONSTANTS
// Centralized data for the entire application
// ============================================

// ============================================
// ROLE DEFINITIONS
// ============================================
export const ROLES = {
    SUPER_ADMIN: 'superadmin',
    ADMIN: 'admin',
    TEACHER: 'teacher',
    STUDENT: 'student',
    PARENT: 'parent',
    ACCOUNTANT: 'accountant',
    RECEPTIONIST: 'receptionist'
};

export const ROLE_CONFIG = {
    [ROLES.SUPER_ADMIN]: {
        label: 'Super Admin',
        icon: 'fa-crown',
        color: 'yellow',
        gradient: 'from-yellow-400 to-orange-500',
        permissions: ['all']
    },
    [ROLES.ADMIN]: {
        label: 'Administrator',
        icon: 'fa-user-shield',
        color: 'cyan',
        gradient: 'from-cyan-400 to-blue-500',
        permissions: ['students', 'teachers', 'fees', 'attendance', 'exams', 'library', 'notifications']
    },
    [ROLES.TEACHER]: {
        label: 'Teacher',
        icon: 'fa-chalkboard-teacher',
        color: 'purple',
        gradient: 'from-purple-400 to-purple-600',
        permissions: ['attendance', 'homework', 'exams', 'salary', 'online-classes']
    },
    [ROLES.STUDENT]: {
        label: 'Student',
        icon: 'fa-user-graduate',
        color: 'emerald',
        gradient: 'from-emerald-400 to-emerald-600',
        permissions: ['timetable', 'homework', 'exams', 'library', 'online-classes']
    },
    [ROLES.PARENT]: {
        label: 'Parent',
        icon: 'fa-user-friends',
        color: 'pink',
        gradient: 'from-pink-400 to-pink-600',
        permissions: ['attendance', 'fees', 'exams', 'notifications']
    },
    [ROLES.ACCOUNTANT]: {
        label: 'Accountant',
        icon: 'fa-calculator',
        color: 'amber',
        gradient: 'from-amber-400 to-amber-600',
        permissions: ['fees', 'salary', 'expenses', 'reports']
    },
    [ROLES.RECEPTIONIST]: {
        label: 'Receptionist',
        icon: 'fa-headset',
        color: 'indigo',
        gradient: 'from-indigo-400 to-indigo-600',
        permissions: ['inquiries', 'visitors', 'admissions']
    }
};

// ============================================
// DEMO ACCOUNTS
// ============================================
export const DEMO_ACCOUNTS = [
    { 
        id: 1,
        email: 'superadmin@edunex.io', 
        password: 'super123', 
        role: ROLES.SUPER_ADMIN, 
        name: 'John Doe',
        avatar: null,
        phone: '+1 234 567 890'
    },
    { 
        id: 2,
        email: 'admin@edunex.io', 
        password: 'admin123', 
        role: ROLES.ADMIN, 
        name: 'Sarah Mitchell',
        avatar: null,
        phone: '+1 234 567 891',
        school: 'Westwood Academy'
    },
    { 
        id: 3,
        email: 'teacher@edunex.io', 
        password: 'teacher123', 
        role: ROLES.TEACHER, 
        name: 'Prof. David Williams',
        avatar: null,
        phone: '+1 234 567 892',
        subject: 'Mathematics',
        classes: ['12-A', '12-B', '11-A']
    },
    { 
        id: 4,
        email: 'student@edunex.io', 
        password: 'student123', 
        role: ROLES.STUDENT, 
        name: 'Alex Johnson',
        avatar: null,
        phone: '+1 234 567 893',
        class: '12-A',
        rollNo: 'STU2024001'
    },
    { 
        id: 5,
        email: 'parent@edunex.io', 
        password: 'parent123', 
        role: ROLES.PARENT, 
        name: 'Michael Johnson',
        avatar: null,
        phone: '+1 234 567 894',
        children: ['Alex Johnson', 'Emma Johnson']
    },
    { 
        id: 6,
        email: 'accountant@edunex.io', 
        password: 'account123', 
        role: ROLES.ACCOUNTANT, 
        name: 'Emily Finance',
        avatar: null,
        phone: '+1 234 567 895'
    },
    { 
        id: 7,
        email: 'receptionist@edunex.io', 
        password: 'reception123', 
        role: ROLES.RECEPTIONIST, 
        name: 'David Front',
        avatar: null,
        phone: '+1 234 567 896'
    },
    { 
        id: 8,
        email: 'demo@edunex.io', 
        password: 'demo123', 
        role: ROLES.ADMIN, 
        name: 'Demo User',
        avatar: null,
        phone: '+1 234 567 897'
    }
];

// ============================================
// SCHOOLS DATA
// ============================================
export const SCHOOLS = [
    { 
        id: 1, 
        name: 'Westwood Academy', 
        code: 'WA001',
        location: 'California, USA', 
        address: '123 Education Lane, San Francisco, CA 94102',
        students: 2450,
        teachers: 156,
        classes: 45,
        color: 'purple',
        logo: null,
        phone: '+1 415 555 0101',
        email: 'info@westwood.edu',
        principal: 'Dr. Robert Smith',
        established: 1985,
        type: 'Private',
        board: 'CBSE',
        status: 'active',
        attendanceRate: 94,
        feeCollection: 87
    },
    { 
        id: 2, 
        name: 'Sunrise International', 
        code: 'SI002',
        location: 'London, UK', 
        address: '45 Academy Road, Westminster, London SW1A 1AA',
        students: 1890,
        teachers: 124,
        classes: 38,
        color: 'emerald',
        logo: null,
        phone: '+44 20 7946 0958',
        email: 'contact@sunrise.edu',
        principal: 'Ms. Elizabeth Brown',
        established: 1992,
        type: 'International',
        board: 'IB',
        status: 'active',
        attendanceRate: 91,
        feeCollection: 92
    },
    { 
        id: 3, 
        name: 'Elite Public School', 
        code: 'EP003',
        location: 'Sydney, Australia', 
        address: '78 Scholar Street, Sydney NSW 2000',
        students: 3120,
        teachers: 198,
        classes: 56,
        color: 'pink',
        logo: null,
        phone: '+61 2 9876 5432',
        email: 'admin@eliteps.edu.au',
        principal: 'Mr. James Wilson',
        established: 1978,
        type: 'Public',
        board: 'State',
        status: 'maintenance',
        attendanceRate: 87,
        feeCollection: 78
    },
    { 
        id: 4, 
        name: 'Brighton Academy', 
        code: 'BA004',
        location: 'New York, USA', 
        address: '200 Fifth Avenue, New York, NY 10010',
        students: 1650,
        teachers: 112,
        classes: 32,
        color: 'cyan',
        logo: null,
        phone: '+1 212 555 0199',
        email: 'hello@brighton.edu',
        principal: 'Dr. Maria Garcia',
        established: 2005,
        type: 'Private',
        board: 'Common Core',
        status: 'active',
        attendanceRate: 96,
        feeCollection: 95
    }
];

// ============================================
// STUDENTS DATA
// ============================================
export const STUDENTS = [
    { 
        id: 1, 
        name: 'Ananya Singh', 
        class: '12-A', 
        section: 'A',
        grade: 12,
        rollNo: 'STU2024001', 
        email: 'ananya@school.com', 
        phone: '+91 98765 43210',
        gender: 'female', 
        dob: '2006-05-15',
        address: '123 Green Avenue, Mumbai',
        parentName: 'Rajesh Singh',
        parentPhone: '+91 98765 43211',
        parentEmail: 'rajesh.singh@email.com',
        avgScore: 98.5,
        attendance: 96,
        status: 'active',
        admissionDate: '2020-04-01',
        bloodGroup: 'A+',
        house: 'Red House',
        avatar: null
    },
    { 
        id: 2, 
        name: 'Vikram Kumar', 
        class: '12-B', 
        section: 'B',
        grade: 12,
        rollNo: 'STU2024002', 
        email: 'vikram@school.com',
        phone: '+91 98765 43220',
        gender: 'male', 
        dob: '2006-08-22',
        address: '456 Lake View, Delhi',
        parentName: 'Anil Kumar',
        parentPhone: '+91 98765 43221',
        parentEmail: 'anil.kumar@email.com',
        avgScore: 96.2,
        attendance: 94,
        status: 'active',
        admissionDate: '2020-04-01',
        bloodGroup: 'B+',
        house: 'Blue House',
        avatar: null
    },
    { 
        id: 3, 
        name: 'Priya Mehta', 
        class: '11-A', 
        section: 'A',
        grade: 11,
        rollNo: 'STU2024003', 
        email: 'priya@school.com',
        phone: '+91 98765 43230',
        gender: 'female', 
        dob: '2007-03-10',
        address: '789 Hill Road, Pune',
        parentName: 'Suresh Mehta',
        parentPhone: '+91 98765 43231',
        parentEmail: 'suresh.mehta@email.com',
        avgScore: 95.8,
        attendance: 98,
        status: 'active',
        admissionDate: '2021-04-01',
        bloodGroup: 'O+',
        house: 'Green House',
        avatar: null
    },
    { 
        id: 4, 
        name: 'Rahul Sharma', 
        class: '10-A', 
        section: 'A',
        grade: 10,
        rollNo: 'STU2024004', 
        email: 'rahul@school.com',
        phone: '+91 98765 43240',
        gender: 'male', 
        dob: '2008-11-25',
        address: '321 Park Street, Bangalore',
        parentName: 'Deepak Sharma',
        parentPhone: '+91 98765 43241',
        parentEmail: 'deepak.sharma@email.com',
        avgScore: 94.5,
        attendance: 92,
        status: 'active',
        admissionDate: '2022-04-01',
        bloodGroup: 'AB+',
        house: 'Yellow House',
        avatar: null
    },
    { 
        id: 5, 
        name: 'Sneha Patel', 
        class: '10-B', 
        section: 'B',
        grade: 10,
        rollNo: 'STU2024005', 
        email: 'sneha@school.com',
        phone: '+91 98765 43250',
        gender: 'female', 
        dob: '2008-07-18',
        address: '654 River Road, Ahmedabad',
        parentName: 'Kiran Patel',
        parentPhone: '+91 98765 43251',
        parentEmail: 'kiran.patel@email.com',
        avgScore: 93.2,
        attendance: 95,
        status: 'active',
        admissionDate: '2022-04-01',
        bloodGroup: 'B-',
        house: 'Red House',
        avatar: null
    },
    { 
        id: 6, 
        name: 'Arjun Reddy', 
        class: '12-A', 
        section: 'A',
        grade: 12,
        rollNo: 'STU2024006', 
        email: 'arjun@school.com',
        phone: '+91 98765 43260',
        gender: 'male', 
        dob: '2006-02-14',
        address: '987 Tech Park, Hyderabad',
        parentName: 'Krishna Reddy',
        parentPhone: '+91 98765 43261',
        parentEmail: 'krishna.reddy@email.com',
        avgScore: 91.8,
        attendance: 88,
        status: 'active',
        admissionDate: '2020-04-01',
        bloodGroup: 'A-',
        house: 'Blue House',
        avatar: null
    }
];

// ============================================
// TEACHERS DATA
// ============================================
export const TEACHERS = [
    { 
        id: 1, 
        name: 'Prof. David Williams', 
        employeeId: 'TCH001',
        email: 'david.williams@school.com',
        phone: '+1 234 567 8901',
        subject: 'Mathematics', 
        department: 'Science',
        classes: ['12-A', '12-B', '11-A'],
        qualification: 'Ph.D. Mathematics',
        experience: 15,
        joinDate: '2010-06-15',
        salary: 75000,
        status: 'active',
        gender: 'male',
        dob: '1978-04-20',
        address: '456 Faculty Lane, San Francisco',
        avatar: null
    },
    { 
        id: 2, 
        name: 'Ms. Sarah Johnson', 
        employeeId: 'TCH002',
        email: 'sarah.johnson@school.com',
        phone: '+1 234 567 8902',
        subject: 'Physics', 
        department: 'Science',
        classes: ['11-A', '11-B', '10-A'],
        qualification: 'M.Sc. Physics',
        experience: 10,
        joinDate: '2014-08-01',
        salary: 65000,
        status: 'active',
        gender: 'female',
        dob: '1985-09-12',
        address: '789 Teacher Street, San Francisco',
        avatar: null
    },
    { 
        id: 3, 
        name: 'Mr. James Brown', 
        employeeId: 'TCH003',
        email: 'james.brown@school.com',
        phone: '+1 234 567 8903',
        subject: 'Chemistry', 
        department: 'Science',
        classes: ['10-A', '10-B', '9-A'],
        qualification: 'M.Sc. Chemistry',
        experience: 8,
        joinDate: '2016-07-20',
        salary: 58000,
        status: 'active',
        gender: 'male',
        dob: '1988-12-05',
        address: '321 Academy Road, San Francisco',
        avatar: null
    },
    { 
        id: 4, 
        name: 'Ms. Emily Davis', 
        employeeId: 'TCH004',
        email: 'emily.davis@school.com',
        phone: '+1 234 567 8904',
        subject: 'English', 
        department: 'Languages',
        classes: ['12-A', '11-A', '10-B'],
        qualification: 'M.A. English Literature',
        experience: 12,
        joinDate: '2012-04-10',
        salary: 62000,
        status: 'active',
        gender: 'female',
        dob: '1982-06-28',
        address: '654 Literature Ave, San Francisco',
        avatar: null
    },
    { 
        id: 5, 
        name: 'Mr. Robert Taylor', 
        employeeId: 'TCH005',
        email: 'robert.taylor@school.com',
        phone: '+1 234 567 8905',
        subject: 'History', 
        department: 'Humanities',
        classes: ['11-B', '10-A', '9-B'],
        qualification: 'M.A. History',
        experience: 6,
        joinDate: '2018-09-01',
        salary: 52000,
        status: 'on-leave',
        gender: 'male',
        dob: '1990-03-15',
        address: '987 Heritage Lane, San Francisco',
        avatar: null
    }
];

// ============================================
// CLASSES DATA
// ============================================
export const CLASSES = [
    { id: 1, name: 'Class 12-A', section: 'A', grade: 12, students: 45, classTeacher: 'Prof. David Williams', room: 'Room 101' },
    { id: 2, name: 'Class 12-B', section: 'B', grade: 12, students: 42, classTeacher: 'Ms. Emily Davis', room: 'Room 102' },
    { id: 3, name: 'Class 11-A', section: 'A', grade: 11, students: 48, classTeacher: 'Ms. Sarah Johnson', room: 'Room 201' },
    { id: 4, name: 'Class 11-B', section: 'B', grade: 11, students: 44, classTeacher: 'Mr. Robert Taylor', room: 'Room 202' },
    { id: 5, name: 'Class 10-A', section: 'A', grade: 10, students: 50, classTeacher: 'Mr. James Brown', room: 'Room 301' },
    { id: 6, name: 'Class 10-B', section: 'B', grade: 10, students: 46, classTeacher: 'Ms. Emily Davis', room: 'Room 302' }
];

// ============================================
// SUBJECTS DATA
// ============================================
export const SUBJECTS = [
    { id: 1, name: 'Mathematics', code: 'MATH', department: 'Science', credits: 5 },
    { id: 2, name: 'Physics', code: 'PHY', department: 'Science', credits: 4 },
    { id: 3, name: 'Chemistry', code: 'CHEM', department: 'Science', credits: 4 },
    { id: 4, name: 'English', code: 'ENG', department: 'Languages', credits: 4 },
    { id: 5, name: 'History', code: 'HIST', department: 'Humanities', credits: 3 },
    { id: 6, name: 'Computer Science', code: 'CS', department: 'Technology', credits: 4 },
    { id: 7, name: 'Biology', code: 'BIO', department: 'Science', credits: 4 },
    { id: 8, name: 'Geography', code: 'GEO', department: 'Humanities', credits: 3 }
];

// ============================================
// ATTENDANCE DATA
// ============================================
export const ATTENDANCE_RECORDS = [
    { date: '2024-12-16', class: '12-A', present: 43, absent: 2, late: 0, total: 45 },
    { date: '2024-12-16', class: '12-B', present: 40, absent: 1, late: 1, total: 42 },
    { date: '2024-12-16', class: '11-A', present: 46, absent: 2, late: 0, total: 48 },
    { date: '2024-12-15', class: '12-A', present: 44, absent: 1, late: 0, total: 45 },
    { date: '2024-12-15', class: '12-B', present: 41, absent: 0, late: 1, total: 42 },
    { date: '2024-12-14', class: '12-A', present: 42, absent: 3, late: 0, total: 45 }
];

export const WEEKLY_ATTENDANCE = [
    { day: 'Mon', present: 2280, absent: 170, total: 2450 },
    { day: 'Tue', present: 2350, absent: 100, total: 2450 },
    { day: 'Wed', present: 2200, absent: 250, total: 2450 },
    { day: 'Thu', present: 2380, absent: 70, total: 2450 },
    { day: 'Fri', present: 2400, absent: 50, total: 2450 },
    { day: 'Sat', present: 1200, absent: 300, total: 1500 }
];

// ============================================
// EXAMS DATA
// ============================================
export const EXAMS = [
    { 
        id: 1, 
        name: 'Mid-Term Examination 2024', 
        type: 'Mid-Term',
        startDate: '2024-10-15', 
        endDate: '2024-10-25',
        classes: ['10-A', '10-B', '11-A', '11-B', '12-A', '12-B'],
        status: 'completed',
        totalMarks: 500,
        passingMarks: 165
    },
    { 
        id: 2, 
        name: 'Final Examination 2024', 
        type: 'Final',
        startDate: '2025-01-10', 
        endDate: '2025-01-25',
        classes: ['10-A', '10-B', '11-A', '11-B', '12-A', '12-B'],
        status: 'upcoming',
        totalMarks: 500,
        passingMarks: 165
    },
    { 
        id: 3, 
        name: 'Unit Test 3', 
        type: 'Unit Test',
        startDate: '2024-12-20', 
        endDate: '2024-12-22',
        classes: ['10-A', '10-B'],
        status: 'ongoing',
        totalMarks: 100,
        passingMarks: 33
    }
];

export const EXAM_RESULTS = [
    { studentId: 1, examId: 1, subjects: { MATH: 98, PHY: 95, CHEM: 92, ENG: 96, CS: 100 }, total: 481, percentage: 96.2, grade: 'A+', rank: 1 },
    { studentId: 2, examId: 1, subjects: { MATH: 95, PHY: 92, CHEM: 90, ENG: 94, CS: 96 }, total: 467, percentage: 93.4, grade: 'A+', rank: 2 },
    { studentId: 3, examId: 1, subjects: { MATH: 92, PHY: 94, CHEM: 88, ENG: 95, CS: 93 }, total: 462, percentage: 92.4, grade: 'A+', rank: 3 }
];

// ============================================
// HOMEWORK DATA
// ============================================
export const HOMEWORK = [
    { 
        id: 1, 
        title: 'Calculus Practice Set', 
        subject: 'Mathematics',
        class: '12-A',
        teacher: 'Prof. David Williams',
        assignedDate: '2024-12-14',
        dueDate: '2024-12-18',
        description: 'Complete exercises 5.1 to 5.5 from Chapter 5',
        attachments: ['calculus_worksheet.pdf'],
        submissions: 38,
        totalStudents: 45,
        status: 'active'
    },
    { 
        id: 2, 
        title: 'Physics Lab Report', 
        subject: 'Physics',
        class: '11-A',
        teacher: 'Ms. Sarah Johnson',
        assignedDate: '2024-12-15',
        dueDate: '2024-12-20',
        description: 'Write a detailed report on the pendulum experiment',
        attachments: ['lab_template.docx'],
        submissions: 28,
        totalStudents: 48,
        status: 'active'
    },
    { 
        id: 3, 
        title: 'Essay Writing', 
        subject: 'English',
        class: '10-A',
        teacher: 'Ms. Emily Davis',
        assignedDate: '2024-12-10',
        dueDate: '2024-12-15',
        description: 'Write a 500-word essay on Climate Change',
        attachments: [],
        submissions: 50,
        totalStudents: 50,
        status: 'completed'
    }
];

// ============================================
// FEES DATA
// ============================================
export const FEE_STRUCTURE = [
    { id: 1, name: 'Tuition Fee', amount: 50000, frequency: 'Yearly', classes: ['All'] },
    { id: 2, name: 'Lab Fee', amount: 5000, frequency: 'Yearly', classes: ['9', '10', '11', '12'] },
    { id: 3, name: 'Library Fee', amount: 2000, frequency: 'Yearly', classes: ['All'] },
    { id: 4, name: 'Sports Fee', amount: 3000, frequency: 'Yearly', classes: ['All'] },
    { id: 5, name: 'Computer Lab Fee', amount: 4000, frequency: 'Yearly', classes: ['6', '7', '8', '9', '10', '11', '12'] },
    { id: 6, name: 'Examination Fee', amount: 2500, frequency: 'Per Exam', classes: ['All'] }
];

export const FEE_PAYMENTS = [
    { id: 1, studentId: 1, studentName: 'Ananya Singh', class: '12-A', amount: 66500, paidAmount: 66500, dueAmount: 0, status: 'paid', paidDate: '2024-04-15', method: 'Online' },
    { id: 2, studentId: 2, studentName: 'Vikram Kumar', class: '12-B', amount: 66500, paidAmount: 50000, dueAmount: 16500, status: 'partial', paidDate: '2024-04-20', method: 'Cash' },
    { id: 3, studentId: 3, studentName: 'Priya Mehta', class: '11-A', amount: 66500, paidAmount: 66500, dueAmount: 0, status: 'paid', paidDate: '2024-04-10', method: 'Bank Transfer' },
    { id: 4, studentId: 4, studentName: 'Rahul Sharma', class: '10-A', amount: 66500, paidAmount: 0, dueAmount: 66500, status: 'pending', paidDate: null, method: null },
    { id: 5, studentId: 5, studentName: 'Sneha Patel', class: '10-B', amount: 66500, paidAmount: 66500, dueAmount: 0, status: 'paid', paidDate: '2024-04-18', method: 'Online' }
];

export const FEE_SUMMARY = {
    totalCollectable: 16293500,
    totalCollected: 14580000,
    totalPending: 1713500,
    collectionRate: 89.5,
    thisMonth: {
        collected: 4580000,
        pending: 800000,
        transactions: 156
    }
};

// ============================================
// SALARY DATA
// ============================================
export const SALARY_STRUCTURE = {
    basic: 0.5,
    hra: 0.2,
    da: 0.15,
    ta: 0.1,
    pf: 0.12,
    tax: 0.1
};

export const SALARY_PAYMENTS = [
    { id: 1, teacherId: 1, name: 'Prof. David Williams', month: 'December 2024', basic: 37500, hra: 15000, da: 11250, ta: 7500, gross: 71250, pf: 4500, tax: 7125, net: 59625, status: 'paid', paidDate: '2024-12-01' },
    { id: 2, teacherId: 2, name: 'Ms. Sarah Johnson', month: 'December 2024', basic: 32500, hra: 13000, da: 9750, ta: 6500, gross: 61750, pf: 3900, tax: 6175, net: 51675, status: 'paid', paidDate: '2024-12-01' },
    { id: 3, teacherId: 3, name: 'Mr. James Brown', month: 'December 2024', basic: 29000, hra: 11600, da: 8700, ta: 5800, gross: 55100, pf: 3480, tax: 5510, net: 46110, status: 'pending', paidDate: null },
    { id: 4, teacherId: 4, name: 'Ms. Emily Davis', month: 'December 2024', basic: 31000, hra: 12400, da: 9300, ta: 6200, gross: 58900, pf: 3720, tax: 5890, net: 49290, status: 'paid', paidDate: '2024-12-01' }
];

// ============================================
// TIMETABLE DATA
// ============================================
export const TIMETABLE = {
    '12-A': {
        'Monday': [
            { period: 1, time: '8:00-8:45', subject: 'Mathematics', teacher: 'Prof. David Williams' },
            { period: 2, time: '8:45-9:30', subject: 'Physics', teacher: 'Ms. Sarah Johnson' },
            { period: 3, time: '9:30-10:15', subject: 'Chemistry', teacher: 'Mr. James Brown' },
            { period: 4, time: '10:30-11:15', subject: 'English', teacher: 'Ms. Emily Davis' },
            { period: 5, time: '11:15-12:00', subject: 'Computer Science', teacher: 'Mr. Tech' },
            { period: 6, time: '12:45-1:30', subject: 'Physical Education', teacher: 'Mr. Sports' }
        ],
        'Tuesday': [
            { period: 1, time: '8:00-8:45', subject: 'English', teacher: 'Ms. Emily Davis' },
            { period: 2, time: '8:45-9:30', subject: 'Mathematics', teacher: 'Prof. David Williams' },
            { period: 3, time: '9:30-10:15', subject: 'Physics', teacher: 'Ms. Sarah Johnson' },
            { period: 4, time: '10:30-11:15', subject: 'Chemistry', teacher: 'Mr. James Brown' },
            { period: 5, time: '11:15-12:00', subject: 'Computer Science', teacher: 'Mr. Tech' },
            { period: 6, time: '12:45-1:30', subject: 'Library', teacher: 'Librarian' }
        ]
    }
};

// ============================================
// LIBRARY DATA
// ============================================
export const LIBRARY_BOOKS = [
    { id: 1, title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', isbn: '978-0262033848', category: 'Computer Science', copies: 5, available: 3, location: 'Shelf A1' },
    { id: 2, title: 'Physics for Scientists', author: 'Raymond A. Serway', isbn: '978-1133947271', category: 'Physics', copies: 8, available: 6, location: 'Shelf B2' },
    { id: 3, title: 'Organic Chemistry', author: 'Paula Yurkanis Bruice', isbn: '978-0134042282', category: 'Chemistry', copies: 6, available: 4, location: 'Shelf C3' },
    { id: 4, title: 'Calculus', author: 'James Stewart', isbn: '978-1285740621', category: 'Mathematics', copies: 10, available: 7, location: 'Shelf A2' },
    { id: 5, title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '978-0141439518', category: 'Literature', copies: 4, available: 2, location: 'Shelf D1' }
];

export const BOOK_ISSUES = [
    { id: 1, bookId: 1, studentId: 1, studentName: 'Ananya Singh', issueDate: '2024-12-01', dueDate: '2024-12-15', returnDate: null, status: 'issued', fine: 0 },
    { id: 2, bookId: 4, studentId: 2, studentName: 'Vikram Kumar', issueDate: '2024-12-05', dueDate: '2024-12-19', returnDate: '2024-12-18', status: 'returned', fine: 0 },
    { id: 3, bookId: 2, studentId: 3, studentName: 'Priya Mehta', issueDate: '2024-11-20', dueDate: '2024-12-04', returnDate: null, status: 'overdue', fine: 120 }
];

// ============================================
// ONLINE CLASSES DATA
// ============================================
export const ONLINE_CLASSES = [
    { id: 1, title: 'Calculus - Differential Equations', subject: 'Mathematics', teacher: 'Prof. David Williams', class: '12-A', date: '2024-12-18', time: '10:00 AM', duration: 60, platform: 'Zoom', link: 'https://zoom.us/j/123456789', status: 'scheduled' },
    { id: 2, title: 'Quantum Mechanics Introduction', subject: 'Physics', teacher: 'Ms. Sarah Johnson', class: '11-A', date: '2024-12-18', time: '11:30 AM', duration: 45, platform: 'Google Meet', link: 'https://meet.google.com/abc-defg-hij', status: 'live' },
    { id: 3, title: 'Organic Chemistry Reactions', subject: 'Chemistry', teacher: 'Mr. James Brown', class: '10-A', date: '2024-12-17', time: '2:00 PM', duration: 60, platform: 'Zoom', link: 'https://zoom.us/j/987654321', status: 'completed', recording: 'https://recording.url' }
];

// ============================================
// NOTIFICATIONS DATA
// ============================================
export const NOTIFICATIONS = [
    { id: 1, type: 'announcement', title: 'Winter Vacation Notice', message: 'School will remain closed from Dec 25 to Jan 5 for winter vacation.', date: '2024-12-15', priority: 'high', read: false, target: 'all' },
    { id: 2, type: 'event', title: 'Annual Sports Day', message: 'Annual Sports Day will be held on December 20, 2024. All students must participate.', date: '2024-12-14', priority: 'medium', read: true, target: 'students' },
    { id: 3, type: 'fee', title: 'Fee Payment Reminder', message: 'Last date for fee payment for Q3 is December 31, 2024.', date: '2024-12-13', priority: 'high', read: false, target: 'parents' },
    { id: 4, type: 'exam', title: 'Final Exam Schedule Released', message: 'Final examination schedule for 2024-25 has been released. Check the portal.', date: '2024-12-12', priority: 'high', read: true, target: 'all' },
    { id: 5, type: 'maintenance', title: 'System Maintenance', message: 'The portal will undergo maintenance on Dec 19 from 2 AM to 4 AM.', date: '2024-12-11', priority: 'low', read: true, target: 'all' }
];

// ============================================
// RECENT ACTIVITIES
// ============================================
export const RECENT_ACTIVITIES = [
    { id: 1, type: 'enrollment', message: 'New student Rahul Sharma enrolled in Class 10-A', time: '5 mins ago', icon: 'fa-user-plus', color: 'emerald' },
    { id: 2, type: 'payment', message: 'Fee payment of ₹25,000 received from Ananya Singh', time: '15 mins ago', icon: 'fa-money-bill', color: 'purple' },
    { id: 3, type: 'result', message: 'Exam results published for Mid-Term 2024', time: '1 hour ago', icon: 'fa-file-alt', color: 'cyan' },
    { id: 4, type: 'notice', message: 'Holiday notice sent to all parents', time: '2 hours ago', icon: 'fa-bell', color: 'yellow' },
    { id: 5, type: 'attendance', message: 'Attendance marked for Class 12-A', time: '3 hours ago', icon: 'fa-calendar-check', color: 'emerald' }
];

// ============================================
// UPCOMING EVENTS
// ============================================
export const UPCOMING_EVENTS = [
    { id: 1, title: 'Annual Sports Day', date: 'Dec 20, 2024', daysLeft: 2, color: 'cyan', type: 'event' },
    { id: 2, title: 'Parent-Teacher Meeting', date: 'Dec 23, 2024', daysLeft: 5, color: 'purple', type: 'meeting' },
    { id: 3, title: 'Winter Vacation Starts', date: 'Dec 25, 2024', daysLeft: 7, color: 'emerald', type: 'holiday' },
    { id: 4, title: 'Final Exams Begin', date: 'Jan 10, 2025', daysLeft: 21, color: 'yellow', type: 'exam' }
];

// ============================================
// STATISTICS & ANALYTICS
// ============================================
export const GLOBAL_STATS = {
    totalSchools: 12,
    totalStudents: 45892,
    totalTeachers: 2847,
    totalStaff: 1250,
    totalRevenue: 4200000,
    monthlyRevenue: [
        { month: 'Jan', amount: 3200000 },
        { month: 'Feb', amount: 3500000 },
        { month: 'Mar', amount: 3800000 },
        { month: 'Apr', amount: 4200000 },
        { month: 'May', amount: 3900000 },
        { month: 'Jun', amount: 4100000 },
        { month: 'Jul', amount: 4500000 },
        { month: 'Aug', amount: 4300000 },
        { month: 'Sep', amount: 4000000 },
        { month: 'Oct', amount: 4400000 },
        { month: 'Nov', amount: 4600000 },
        { month: 'Dec', amount: 4800000 }
    ],
    attendanceRate: 94.2,
    feeCollectionRate: 85,
    systemUptime: 99.9
};

export const SCHOOL_STATS = {
    students: {
        total: 2450,
        male: 1280,
        female: 1170,
        newAdmissions: 124
    },
    teachers: {
        total: 156,
        present: 148,
        onLeave: 8
    },
    classes: {
        total: 45,
        active: 42
    },
    attendance: {
        today: 94.2,
        weekly: 93.8,
        monthly: 92.5
    },
    fees: {
        totalCollectable: 16293500,
        collected: 14580000,
        pending: 1713500,
        collectionRate: 89.5
    }
};

// ============================================
// SYSTEM HEALTH
// ============================================
export const SYSTEM_HEALTH = {
    serverUptime: 99.9,
    databaseResponseTime: 24,
    storageUsed: 2.4,
    storageTotal: 5,
    apiRequests: 12400,
    activeUsers: 1250,
    lastBackup: '2024-12-18 02:00:00',
    securityScore: 'A+'
};

// ============================================
// AUDIT LOGS
// ============================================
export const AUDIT_LOGS = [
    { id: 1, action: 'User Login', user: 'admin@edunex.io', role: 'Admin', timestamp: '2024-12-18 09:15:00', ip: '192.168.1.100', status: 'success' },
    { id: 2, action: 'Student Added', user: 'admin@edunex.io', role: 'Admin', timestamp: '2024-12-18 09:20:00', ip: '192.168.1.100', status: 'success', details: 'Added student: Rahul Sharma' },
    { id: 3, action: 'Fee Payment Recorded', user: 'accountant@edunex.io', role: 'Accountant', timestamp: '2024-12-18 10:30:00', ip: '192.168.1.105', status: 'success', details: 'Payment: ₹25,000' },
    { id: 4, action: 'System Backup', user: 'System', role: 'Automated', timestamp: '2024-12-18 02:00:00', ip: 'localhost', status: 'success', details: 'Daily backup completed' },
    { id: 5, action: 'Failed Login Attempt', user: 'unknown@test.com', role: 'Unknown', timestamp: '2024-12-17 23:45:00', ip: '203.45.67.89', status: 'failed', details: 'Invalid credentials' }
];

// ============================================
// INQUIRIES & VISITORS (Receptionist)
// ============================================
export const INQUIRIES = [
    { id: 1, name: 'Mr. Sharma', phone: '+91 98765 00001', email: 'sharma@email.com', purpose: 'Admission Inquiry', class: '10', date: '2024-12-18', status: 'pending', notes: 'Looking for admission for son' },
    { id: 2, name: 'Ms. Gupta', phone: '+91 98765 00002', email: 'gupta@email.com', purpose: 'Fee Structure', class: '8', date: '2024-12-17', status: 'resolved', notes: 'Shared fee brochure' },
    { id: 3, name: 'Mr. Patel', phone: '+91 98765 00003', email: 'patel@email.com', purpose: 'School Tour', class: '6', date: '2024-12-16', status: 'scheduled', notes: 'Tour scheduled for Dec 20' }
];

export const VISITORS = [
    { id: 1, name: 'John Smith', purpose: 'Parent Meeting', studentName: 'Alex Smith', class: '10-A', checkIn: '2024-12-18 10:00', checkOut: '2024-12-18 11:30', badge: 'V001' },
    { id: 2, name: 'Tech Support', purpose: 'Computer Lab Maintenance', studentName: null, class: null, checkIn: '2024-12-18 09:00', checkOut: null, badge: 'V002' },
    { id: 3, name: 'Mrs. Verma', purpose: 'Fee Payment', studentName: 'Rohan Verma', class: '8-B', checkIn: '2024-12-17 14:00', checkOut: '2024-12-17 14:30', badge: 'V003' }
];

// ============================================
// HELPER FUNCTIONS
// ============================================
export const getStudentById = (id) => STUDENTS.find(s => s.id === id);
export const getTeacherById = (id) => TEACHERS.find(t => t.id === id);
export const getClassByName = (name) => CLASSES.find(c => c.name === name);
export const getSchoolById = (id) => SCHOOLS.find(s => s.id === id);
export const getBookById = (id) => LIBRARY_BOOKS.find(b => b.id === id);

export const formatCurrency = (amount, currency = '₹') => {
    if (amount >= 10000000) return `${currency}${(amount / 10000000).toFixed(1)}Cr`;
    if (amount >= 100000) return `${currency}${(amount / 100000).toFixed(1)}L`;
    if (amount >= 1000) return `${currency}${(amount / 1000).toFixed(1)}K`;
    return `${currency}${amount.toLocaleString()}`;
};

export const formatNumber = (num) => {
    return new Intl.NumberFormat().format(num);
};

export const getStatusColor = (status) => {
    const colors = {
        active: 'emerald',
        completed: 'emerald',
        paid: 'emerald',
        present: 'emerald',
        pending: 'yellow',
        partial: 'yellow',
        scheduled: 'cyan',
        ongoing: 'cyan',
        live: 'cyan',
        issued: 'purple',
        'on-leave': 'orange',
        absent: 'red',
        overdue: 'red',
        failed: 'red',
        maintenance: 'yellow',
        inactive: 'gray'
    };
    return colors[status] || 'gray';
};

export default {
    ROLES,
    ROLE_CONFIG,
    DEMO_ACCOUNTS,
    SCHOOLS,
    STUDENTS,
    TEACHERS,
    CLASSES,
    SUBJECTS,
    ATTENDANCE_RECORDS,
    WEEKLY_ATTENDANCE,
    EXAMS,
    EXAM_RESULTS,
    HOMEWORK,
    FEE_STRUCTURE,
    FEE_PAYMENTS,
    FEE_SUMMARY,
    SALARY_STRUCTURE,
    SALARY_PAYMENTS,
    TIMETABLE,
    LIBRARY_BOOKS,
    BOOK_ISSUES,
    ONLINE_CLASSES,
    NOTIFICATIONS,
    RECENT_ACTIVITIES,
    UPCOMING_EVENTS,
    GLOBAL_STATS,
    SCHOOL_STATS,
    SYSTEM_HEALTH,
    AUDIT_LOGS,
    INQUIRIES,
    VISITORS
};
