const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, doc, getDoc } = require('firebase/firestore');
const { pool } = require('./db');

const firebaseConfig = {
  apiKey: 'AIzaSyApKv5R-G3R1JodyVkG_vxz-i2mCqguzgU',
  authDomain: 'balajiagencies-99561.firebaseapp.com',
  projectId: 'balajiagencies-99561',
  storageBucket: 'balajiagencies-99561.firebasestorage.app',
  messagingSenderId: '966669363379',
  appId: '1:966669363379:web:2aede01331191572d5a8c6'
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function migrateAll() {
  const conn = await pool.getConnection();
  console.log('[MIGRATION] Starting fast bulk migration from Firebase to Hostinger MySQL...');

  try {
    // -------------------------------------------------------------------------
    // 1. MIGRATE SETTINGS
    // -------------------------------------------------------------------------
    console.log('[MIGRATION] 1/5 Migrating Settings...');
    const settingsSnap = await getDoc(doc(db, 'metadata', 'settings'));
    if (settingsSnap.exists()) {
      const data = settingsSnap.data();
      for (const [key, val] of Object.entries(data)) {
        const strVal = typeof val === 'object' ? JSON.stringify(val) : String(val);
        await conn.query(
          'INSERT INTO settings (key_name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = ?',
          [key, strVal, strVal]
        );
      }
      console.log(' -> Settings migrated successfully!');
    }

    // -------------------------------------------------------------------------
    // 2. MIGRATE BLOGS
    // -------------------------------------------------------------------------
    console.log('[MIGRATION] 2/5 Migrating Blogs...');
    const blogsSnap = await getDocs(collection(db, 'blogs'));
    for (const b of blogsSnap.docs) {
      const data = b.data();
      const slug = (data.title || 'blog').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + b.id;
      const createdAt = data.createdAt ? new Date(data.createdAt) : new Date();
      await conn.query(
        'INSERT IGNORE INTO blogs (title, slug, content, excerpt, image, created_at) VALUES (?, ?, ?, ?, ?, ?)',
        [data.title || '', slug, data.content || '', data.excerpt || '', data.image || '', createdAt]
      );
    }
    console.log(` -> Migrated ${blogsSnap.size} blogs!`);

    // -------------------------------------------------------------------------
    // 3. MIGRATE GALLERY
    // -------------------------------------------------------------------------
    console.log('[MIGRATION] 3/5 Migrating Gallery & Videos...');
    const gallerySnap = await getDocs(collection(db, 'gallery'));
    for (const g of gallerySnap.docs) {
      const data = g.data();
      const createdAt = data.createdAt ? new Date(data.createdAt) : new Date();
      await conn.query(
        'INSERT IGNORE INTO gallery (type, url, title, created_at) VALUES (?, ?, ?, ?)',
        [data.type || 'photo', data.url || '', data.title || '', createdAt]
      );
    }
    console.log(` -> Migrated ${gallerySnap.size} gallery items!`);

    // -------------------------------------------------------------------------
    // 4. MIGRATE CONTACTS
    // -------------------------------------------------------------------------
    console.log('[MIGRATION] 4/5 Migrating Contacts...');
    const contactsSnap = await getDocs(collection(db, 'contacts'));
    const contactsRows = [];
    for (const c of contactsSnap.docs) {
      const data = c.data();
      const createdAt = data.createdAt?.toDate ? data.createdAt.toDate() : (data.createdAt ? new Date(data.createdAt) : new Date());
      contactsRows.push([
        data.name || '',
        data.email || '',
        data.phone || '',
        data.subject || '',
        data.message || '',
        createdAt
      ]);
    }
    if (contactsRows.length > 0) {
      await conn.query(
        'INSERT INTO contacts (name, email, phone, subject, message, created_at) VALUES ?',
        [contactsRows]
      );
    }
    console.log(` -> Migrated ${contactsRows.length} contacts!`);

    // -------------------------------------------------------------------------
    // 5. MIGRATE ORDERS & ORDER ITEMS (BULK)
    // -------------------------------------------------------------------------
    console.log('[MIGRATION] 5/5 Fetching all Orders from Firebase...');
    const ordersSnap = await getDocs(collection(db, 'orders'));
    console.log(` -> Found ${ordersSnap.size} total orders in Firebase.`);

    const docs = ordersSnap.docs;
    const batchSize = 250;
    let totalOrdersMigrated = 0;
    let totalItemsMigrated = 0;
    let maxOrderNum = 1;

    // Get set of orderIds already in MySQL
    const [existingOrders] = await conn.query('SELECT order_id FROM orders');
    const existingSet = new Set(existingOrders.map(o => o.order_id));
    console.log(` -> Existing orders in MySQL: ${existingSet.size}`);

    for (let i = 0; i < docs.length; i += batchSize) {
      const batchDocs = docs.slice(i, i + batchSize);
      const ordersBatch = [];
      const itemsBatch = [];

      for (let j = 0; j < batchDocs.length; j++) {
        const docSnap = batchDocs[j];
        const data = docSnap.data();
        const orderId = data.orderId || docSnap.id;

        if (existingSet.has(orderId)) continue;
        existingSet.add(orderId);

        const orderNumber = parseInt(data.orderNumber, 10) || (i + j + 1);
        if (orderNumber > maxOrderNum) maxOrderNum = orderNumber;

        const createdAt = data.createdAt ? new Date(data.createdAt) : new Date();

        ordersBatch.push([
          orderId,
          orderNumber,
          data.name || 'Customer',
          data.email || '',
          data.phone || '',
          data.address || '',
          parseFloat(data.paidAmount) || 0,
          data.paymentStatus || 'Pending',
          data.shippingStatus || 'Pending',
          createdAt
        ]);

        if (Array.isArray(data.items)) {
          for (const it of data.items) {
            itemsBatch.push([
              orderId,
              it.name || 'Item',
              parseFloat(it.discount_price) || 0,
              parseInt(it.qty, 10) || 1,
              parseFloat(it.total) || 0
            ]);
          }
        }
      }

      if (ordersBatch.length > 0) {
        await conn.query(
          `INSERT IGNORE INTO orders 
           (order_id, order_number, name, email, phone, address, paid_amount, payment_status, shipping_status, created_at) 
           VALUES ?`,
          [ordersBatch]
        );
        totalOrdersMigrated += ordersBatch.length;
      }

      if (itemsBatch.length > 0) {
        await conn.query(
          `INSERT INTO order_items 
           (order_id, product_name, discount_price, qty, total) 
           VALUES ?`,
          [itemsBatch]
        );
        totalItemsMigrated += itemsBatch.length;
      }

      console.log(` -> Progress: ${Math.min(i + batchSize, docs.length)} / ${docs.length} orders processed (Inserted ${ordersBatch.length} orders, ${itemsBatch.length} items)...`);
    }

    // Update settings orderCounter to maxOrderNum + 1
    await conn.query(
      "INSERT INTO settings (key_name, value) VALUES ('orderCounter', ?) ON DUPLICATE KEY UPDATE value = ?",
      [String(maxOrderNum + 1), String(maxOrderNum + 1)]
    );

    console.log('====================================================');
    console.log('[MIGRATION COMPLETE]');
    console.log(`Total Orders Migrated to MySQL: ${totalOrdersMigrated}`);
    console.log(`Total Order Items Migrated to MySQL: ${totalItemsMigrated}`);
    console.log(`Next Order Counter: ${maxOrderNum + 1}`);
    console.log('====================================================');

  } catch (err) {
    console.error('[MIGRATION FAILED]:', err);
  } finally {
    conn.release();
    process.exit(0);
  }
}

migrateAll();
