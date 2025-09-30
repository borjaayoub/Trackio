import { faker } from '@faker-js/faker';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import { fileURLToPath } from "url";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, "../.env") });

// User Schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Transaction Schema
const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    enum: ["income", "expense"],
    required: true,
  },
  category: {
    type: String,
    default: "General",
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model('User', userSchema);
const Transaction = mongoose.model('Transaction', transactionSchema);

// Categories for transactions
const expenseCategories = [
  'Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 
  'Bills & Utilities', 'Health & Fitness', 'Travel', 'Education',
  'Personal Care', 'Home & Garden', 'Insurance', 'Gifts & Donations'
];

const incomeCategories = [
  'Salary', 'Freelance', 'Business', 'Investment', 'Bonus',
  'Rental', 'Royalties', 'Commission', 'Grant', 'Side Hustle'
];

// Generate expense transaction
const generateExpenseTransaction = (userId) => {
  const category = faker.helpers.arrayElement(expenseCategories);
  let text, amount;

  switch (category) {
    case 'Food & Dining':
      text = faker.helpers.arrayElement([
        'Grocery shopping', 'Restaurant dinner', 'Coffee shop', 
        'Fast food', 'Lunch', 'Pizza delivery', 'Breakfast'
      ]);
      amount = faker.number.int({ min: 30, max: 300 });
      break;
    case 'Transportation':
      text = faker.helpers.arrayElement([
        'Gas station', 'Uber ride', 'Bus fare', 'Parking fee', 
        'Car maintenance', 'Taxi', 'Train ticket'
      ]);
      amount = faker.number.int({ min: 10, max: 1500 });
      break;
    case 'Shopping':
      text = faker.helpers.arrayElement([
        'Online shopping', 'Clothing store', 'Electronics', 
        'Books', 'Home goods', 'Shoes', 'Accessories'
      ]);
      amount = faker.number.int({ min: 25, max: 10000 });
      break;
    case 'Entertainment':
      text = faker.helpers.arrayElement([
        'Movie tickets', 'Concert', 'Gaming subscription', 
        'Streaming service', 'Sports event', 'Theater show'
      ]);
      amount = faker.number.int({ min: 10, max: 500 });
      break;
    case 'Bills & Utilities':
      text = faker.helpers.arrayElement([
        'Electric bill', 'Water bill', 'Internet bill', 
        'Phone bill', 'Gas bill', 'Rent', 'Insurance premium'
      ]);
      amount = faker.number.int({ min: 40, max: 2000 });
      break;
    case 'Health & Fitness':
      text = faker.helpers.arrayElement([
        'Gym membership', 'Doctor visit', 'Pharmacy', 
        'Dental checkup', 'Vitamins', 'Medical insurance'
      ]);
      amount = faker.number.int({ min: 30, max: 650 });
      break;
    default:
      text = faker.commerce.productName();
      amount = faker.number.int({ min: 10, max: 100 });
  }

  return {
    userId,
    text,
    amount,
    type: 'expense',
    category,
    date: faker.date.between({ from: '2024-01-01', to: '2025-08-29' })
  };
};

// Generate income transaction
const generateIncomeTransaction = (userId) => {
  const category = faker.helpers.arrayElement(incomeCategories);
  let text, amount;

  switch (category) {
    case 'Salary':
      text = faker.helpers.arrayElement([
        'Monthly salary', 'Weekly paycheck', 'Overtime pay', 'Bonus payment'
      ]);
      amount = faker.number.int({ min: 2000, max: 8000 });
      break;
    case 'Freelance':
      text = faker.helpers.arrayElement([
        'Web design project', 'Consulting work', 'Writing gig', 
        'Photography session', 'Tutoring', 'Translation work'
      ]);
      amount = faker.number.int({ min: 200, max: 2000 });
      break;
    case 'Business':
      text = faker.helpers.arrayElement([
        'Product sales', 'Service revenue', 'Client payment', 
        'Contract work', 'Business profit'
      ]);
      amount = faker.number.int({ min: 300, max: 3000 });
      break;
    case 'Investment':
      text = faker.helpers.arrayElement([
        'Stock dividends', 'Crypto gains', 'Bond interest', 
        'Mutual fund', 'Real estate profit'
      ]);
      amount = faker.number.int({ min: 100, max: 1500 });
      break;
    default:
      text = `${category} income`;
      amount = faker.number.int({ min: 50, max: 1000 });
  }

  return {
    userId,
    text,
    amount,
    type: 'income',
    category,
    date: faker.date.between({ from: '2024-01-01', to: '2025-08-29' })
  };
};

// Main seeding function
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Transaction.deleteMany({});
    console.log('Cleared existing data');

    // Generate and insert users (30-40 users)
    const userCount = faker.number.int({ min: 10, max: 20 });
    const users = [];
    for (let i = 0; i < userCount; i++) {
      const hashedPassword = await bcrypt.hash('1234', 10);
      
      const user = {
        name: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        password: hashedPassword,
        createdAt: faker.date.between({ from: '2024-01-01', to: '2025-08-29' })
      };
      users.push(user);
    }

    const insertedUsers = await User.insertMany(users);
    console.log(`✅ Inserted ${insertedUsers.length} users`);

    // Generate and insert transactions
    const transactions = [];
    
    // Generate 3-5 transactions per user
    for (const user of insertedUsers) {
      const numTransactions = faker.number.int({ min: 15, max: 30 });
      
      for (let i = 0; i < numTransactions; i++) {
        // 60% chance of expense, 40% chance of income
        const isExpense = faker.datatype.boolean({ probability: 0.6 });
        
        const transaction = isExpense 
          ? generateExpenseTransaction(user._id)
          : generateIncomeTransaction(user._id);
          
        transactions.push(transaction);
      }
    }

    const insertedTransactions = await Transaction.insertMany(transactions);
    console.log(`✅ Inserted ${insertedTransactions.length} transactions`);

    // Display summary
    console.log('\n📊 Database Summary:');
    console.log(`Users: ${insertedUsers.length}`);
    console.log(`Transactions: ${insertedTransactions.length}`);
    
    const totalIncome = insertedTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = insertedTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    
    console.log(`Total Income: $${totalIncome.toLocaleString()}`);
    console.log(`Total Expenses: $${totalExpenses.toLocaleString()}`);
    console.log(`Net Balance: $${(totalIncome - totalExpenses).toLocaleString()}`);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Database connection closed');
    process.exit();
  }
};

// Run the seeder
seedDatabase();

// To run this script:
// npm install @faker-js/faker bcrypt
// node seed.js