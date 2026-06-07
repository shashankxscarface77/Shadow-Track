require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Item = require('./models/Item');
const Match = require('./models/Match');
const Claim = require('./models/Claim');

const adminEmail = process.env.ADMIN_EMAIL || 'admin@shadowtrack.edu';
const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@2024!';

const studentsData = [
  { name: 'Aarav Sharma', email: 'aarav.sharma@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN001', department: 'CSE', year: 3, phone: '9876543210' },
  { name: 'Aditi Patel', email: 'aditi.patel@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN002', department: 'ISE', year: 2, phone: '9876543211' },
  { name: 'Amit Verma', email: 'amit.verma@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN003', department: 'ECE', year: 4, phone: '9876543212' },
  { name: 'Ananya Rao', email: 'ananya.rao@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN004', department: 'EEE', year: 1, phone: '9876543213' },
  { name: 'Arjun Nair', email: 'arjun.nair@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN005', department: 'Mechanical', year: 3, phone: '9876543214' },
  { name: 'Divya Iyer', email: 'divya.iyer@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN006', department: 'CSE', year: 2, phone: '9876543215' },
  { name: 'Karan Gupta', email: 'karan.gupta@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN007', department: 'ISE', year: 4, phone: '9876543216' },
  { name: 'Neha Reddy', email: 'neha.reddy@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN008', department: 'ECE', year: 3, phone: '9876543217' },
  { name: 'Rohan Sen', email: 'rohan.sen@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN009', department: 'Mechanical', year: 2, phone: '9876543218' },
  { name: 'Sanjana Joshi', email: 'sanjana.joshi@shadowtrack.edu', password: 'Password@123', role: 'Student', studentId: 'USN010', department: 'CSE', year: 1, phone: '9876543219' }
];

const staffData = [
  { name: 'Dr Ramesh Kumar', email: 'ramesh.kumar@shadowtrack.edu', password: 'Password@123', role: 'Staff', staffId: 'STF001', department: 'CSE', phone: '9123456780' },
  { name: 'Prof Sunita Sen', email: 'sunita.sen@shadowtrack.edu', password: 'Password@123', role: 'Staff', staffId: 'STF002', department: 'ISE', phone: '9123456781' },
  { name: 'Dr Anil Mehta', email: 'anil.mehta@shadowtrack.edu', password: 'Password@123', role: 'Staff', staffId: 'STF003', department: 'ECE', phone: '9123456782' },
  { name: 'Mrs Geeta Rao', email: 'geeta.rao@shadowtrack.edu', password: 'Password@123', role: 'Staff', staffId: 'STF004', department: 'EEE', phone: '9123456783' },
  { name: 'Mr Suresh Gowda', email: 'suresh.gowda@shadowtrack.edu', password: 'Password@123', role: 'Staff', staffId: 'STF005', department: 'Mechanical', phone: '9123456784' }
];

// Unsplash premium sample image URLs that fetch quickly
const images = {
  iphone: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=224&q=80',
  laptop: 'https://images.unsplash.com/photo-1496181130204-755241524eab?w=224&q=80',
  wallet: 'https://images.unsplash.com/photo-1627124765135-56c33fc3ae1f?w=224&q=80',
  keys: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=224&q=80',
  bag: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=224&q=80',
  watch: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=224&q=80',
  bottle: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=224&q=80',
  book: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=224&q=80',
  umbrella: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=224&q=80',
  spectacles: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=224&q=80'
};

async function seed() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected.');

    // Clean up existing seeded data
    console.log('Cleaning up existing seed data...');
    await User.deleteMany({ seeded: true });
    await Item.deleteMany({ seeded: true });
    // Also delete matches & claims just in case to avoid stale ids
    await Match.deleteMany({});
    await Claim.deleteMany({});

    // Ensure we don't duplicate admin if it exists
    await User.deleteMany({ email: adminEmail });

    console.log('Seeding admin account...');
    const admin = new User({
      name: 'System Admin',
      email: adminEmail,
      password: adminPassword,
      role: 'Admin',
      seeded: true
    });
    await admin.save();

    console.log('Seeding student accounts...');
    const students = [];
    for (const s of studentsData) {
      const student = new User({ ...s, seeded: true });
      await student.save();
      students.push(student);
    }

    console.log('Seeding staff accounts...');
    const staff = [];
    for (const st of staffData) {
      const stUser = new User({ ...st, seeded: true });
      await stUser.save();
      staff.push(stUser);
    }

    console.log('Seeding lost and found reports...');

    // 10 Lost Reports
    const lostReports = [
      { type: 'lost', itemName: 'iPhone 13 Pro', category: 'Electronics', description: 'Blue iPhone 13 Pro with a transparent cover. Dropped near canteen.', location: 'Main Canteen', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), imageUrl: images.iphone, reportedBy: students[0]._id },
      { type: 'lost', itemName: 'Dell XPS 13', category: 'Electronics', description: 'Silver color Dell laptop with college stickers on the back.', location: 'Library Seminar Hall', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), imageUrl: images.laptop, reportedBy: students[1]._id },
      { type: 'lost', itemName: 'Brown Leather Wallet', category: 'Accessories', description: 'Containing college ID, driving license, and cash.', location: 'Block B Ground Floor', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), imageUrl: images.wallet, reportedBy: students[2]._id },
      { type: 'lost', itemName: 'Suzuki Bike Keys', category: 'Keys', description: 'Keys with a red Suzuki keychain.', location: 'Parking Lot A', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), imageUrl: images.keys, reportedBy: students[3]._id },
      { type: 'lost', itemName: 'Wildcraft Black Backpack', category: 'Bags', description: 'Contains textbooks and lab records of EEE department.', location: 'Room 304 Block C', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), imageUrl: images.bag, reportedBy: students[4]._id },
      { type: 'lost', itemName: 'Fossil Smartwatch', category: 'Accessories', description: 'Black color strap smart watch. Fossil Gen 6.', location: 'Gymnasium', date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), imageUrl: images.watch, reportedBy: students[5]._id },
      { type: 'lost', itemName: 'Milton Steel Bottle', category: 'Other', description: 'Silver color water bottle, scratch on bottom.', location: 'Chemistry Lab', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), imageUrl: images.bottle, reportedBy: students[6]._id },
      { type: 'lost', itemName: 'Calculus Textbook', category: 'Stationery', description: 'Thomas Calculus textbook, 14th edition, name written on front page.', location: 'Library Reading Room', date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), imageUrl: images.book, reportedBy: students[7]._id },
      { type: 'lost', itemName: 'Blue Umbrella', category: 'Other', description: 'Foldable blue umbrella with wooden handle.', location: 'Auditorium', date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), imageUrl: images.umbrella, reportedBy: students[8]._id },
      { type: 'lost', itemName: 'Ray-Ban Sunglasses', category: 'Accessories', description: 'Black aviator sunglasses in a brown cover.', location: 'Sports Ground', date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), imageUrl: images.spectacles, reportedBy: students[9]._id }
    ];

    // 10 Found Reports (Some matches are designed to overlap)
    const foundReports = [
      { type: 'found', itemName: 'iPhone 13', category: 'Electronics', description: 'Found a blue iPhone 13 near the dining area. Screen is locked.', location: 'Main Canteen', date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), imageUrl: images.iphone, reportedBy: staff[0]._id },
      { type: 'found', itemName: 'Dell XPS Laptop', category: 'Electronics', description: 'Found a Dell laptop with some college stickers in Library hall.', location: 'Library Seminar Hall', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), imageUrl: images.laptop, reportedBy: staff[1]._id },
      { type: 'found', itemName: 'Leather Wallet', category: 'Accessories', description: 'Brown wallet containing college ID card of CSE student.', location: 'Block B Ground Floor', date: new Date(Date.now()), imageUrl: images.wallet, reportedBy: staff[2]._id },
      { type: 'found', itemName: 'Bike Key', category: 'Keys', description: 'Key found on the ground in parking. Suzuki logo keychain attached.', location: 'Parking Lot A', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), imageUrl: images.keys, reportedBy: staff[3]._id },
      { type: 'found', itemName: 'Black Wildcraft Bag', category: 'Bags', description: 'Black backpack with books left on a bench in block C.', location: 'Room 304 Block C', date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), imageUrl: images.bag, reportedBy: staff[4]._id },
      { type: 'found', itemName: 'Smart Watch', category: 'Accessories', description: 'Black smartwatch found in Gym locker room.', location: 'Gymnasium', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), imageUrl: images.watch, reportedBy: students[0]._id },
      { type: 'found', itemName: 'Steel Water Bottle', category: 'Other', description: 'Found a Milton water bottle near chemistry workbench.', location: 'Chemistry Lab', date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), imageUrl: images.bottle, reportedBy: students[1]._id },
      { type: 'found', itemName: 'Math Book', category: 'Stationery', description: 'Calculus textbook found near windows in the library.', location: 'Library Reading Room', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), imageUrl: images.book, reportedBy: students[2]._id },
      { type: 'found', itemName: 'Folded Umbrella', category: 'Other', description: 'Umbrella found on sports bench, navy blue.', location: 'Sports Ground', date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), imageUrl: images.umbrella, reportedBy: students[3]._id },
      { type: 'found', itemName: 'Aviator Glasses', category: 'Accessories', description: 'Ray-Ban aviator glasses found in brown case.', location: 'Sports Ground', date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), imageUrl: images.spectacles, reportedBy: students[4]._id }
    ];

    const seededLost = [];
    for (const report of lostReports) {
      const item = new Item({ ...report, seeded: true, status: 'approved' });
      await item.save();
      seededLost.push(item);
    }

    const seededFound = [];
    for (const report of foundReports) {
      const item = new Item({ ...report, seeded: true, status: 'approved' });
      await item.save();
      seededFound.push(item);
    }

    console.log('Triggering matching service for all seeded reports to generate Match scores...');
    const { computeMatchesForItem } = require('./services/matchingService');

    // Run matching on lost reports (which will match against found ones and write to Match db)
    for (const item of seededLost) {
      await computeMatchesForItem(item);
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
