import { MongoClient } from 'mongodb';

const uri = "mongodb+srv://Vercel-Admin-atlas-citron-fountain:<db_password>@atlas-citron-fountain.h6wgd6i.mongodb.net/the_bake_home?appName=atlas-citron-fountain";
const client = new MongoClient(uri);

const DEFAULT_CUSTOMERS = [
  {
    customer_id: "CUST-00001",
    name: "Sarah Ahmed",
    mobile: "0504676263",
    email: "sarah@gmail.com",
    address: "Al Majaz 2, Sharjah, UAE",
    total_orders: 5,
    created_at: "2026-01-10T10:30:00.000Z"
  },
  {
    customer_id: "CUST-00002",
    name: "Mohammed Al Mansoori",
    mobile: "0561234567",
    email: "mohammed@yahoo.com",
    address: "Downtown Dubai, UAE",
    total_orders: 2,
    created_at: "2026-02-14T14:20:00.000Z"
  },
  {
    customer_id: "CUST-00003",
    name: "Fatima Khalid",
    mobile: "0549876543",
    email: "fatima.k@gmail.com",
    address: "Al Jurf, Ajman, UAE",
    total_orders: 1,
    created_at: "2026-03-22T11:15:00.000Z"
  }
];

const DEFAULT_ORDERS = [
  {
    order_id: "TCB-00001",
    customer_id: "CUST-00001",
    customer_name: "Sarah Ahmed",
    mobile: "0504676263",
    email: "sarah@gmail.com",
    product_name: "Classic Chocolate Truffle",
    category: "Theme Cakes",
    quantity: 1,
    weight: "1.5 KG",
    flavor: "Classic Dark Chocolate",
    delivery_date: "2026-06-10",
    delivery_time: "17:00",
    delivery_address: "Al Majaz 2, Sharjah, UAE",
    notes: "Please write 'Happy Birthday Sarah' on the cake.",
    status: "Confirmed",
    created_at: "2026-06-01T10:30:00.000Z"
  },
  {
    order_id: "TCB-00002",
    customer_id: "CUST-00002",
    customer_name: "Mohammed Al Mansoori",
    mobile: "0561234567",
    email: "mohammed@yahoo.com",
    product_name: "Princess Castle Theme Cake",
    category: "Custom Cakes",
    quantity: 1,
    weight: "2 KG",
    flavor: "Chocolate Fudge",
    delivery_date: "2026-06-15",
    delivery_time: "15:00",
    delivery_address: "Downtown Dubai, UAE",
    notes: "Make it light pink fondant with glitter stars.",
    status: "Pending",
    created_at: "2026-06-02T14:20:00.000Z"
  },
  {
    order_id: "TCB-00003",
    customer_id: "CUST-00003",
    customer_name: "Fatima Khalid",
    mobile: "0549876543",
    email: "fatima.k@gmail.com",
    product_name: "Nutella Overload Brownies",
    category: "Brownies",
    quantity: 1,
    weight: "Box of 12",
    flavor: "Nutella Swirl",
    delivery_date: "2026-06-05",
    delivery_time: "18:00",
    delivery_address: "Al Jurf, Ajman, UAE",
    notes: "Add some extra toasted hazelnuts on top.",
    status: "Preparing",
    created_at: "2026-06-03T11:15:00.000Z"
  },
  {
    order_id: "TCB-00004",
    customer_id: "CUST-00001",
    customer_name: "Sarah Ahmed",
    mobile: "0504676263",
    email: "sarah@gmail.com",
    product_name: "Classic Fudgy Brownie Box",
    category: "Hampers",
    quantity: 1,
    weight: "Box of 6",
    flavor: "Classic Fudgy",
    delivery_date: "2026-05-10",
    delivery_time: "12:00",
    delivery_address: "Al Majaz 2, Sharjah, UAE",
    notes: "",
    status: "Delivered",
    created_at: "2026-05-09T09:00:00.000Z"
  }
];

async function seed() {
  try {
    await client.connect();
    console.log("Connected successfully to server");
    
    const db = client.db("the_bake_home");
    const ordersCol = db.collection("bakehome_orders");
    const customersCol = db.collection("bakehome_customers");

    console.log("Dropping existing collections if they exist...");
    try { await ordersCol.drop(); } catch (e) {}
    try { await customersCol.drop(); } catch (e) {}

    console.log("Inserting orders...");
    await ordersCol.insertMany(DEFAULT_ORDERS);
    
    console.log("Inserting customers...");
    await customersCol.insertMany(DEFAULT_CUSTOMERS);

    console.log("Seeding complete!");
  } finally {
    await client.close();
  }
}

seed().catch(console.dir);
