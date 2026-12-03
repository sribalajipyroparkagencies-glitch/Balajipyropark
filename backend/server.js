const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const axios = require('axios');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');

// Load environment variables
dotenv.config();

const { pool, query } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'balaji_sivakasi_secret_key_2026';

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Uploads static directory
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// Multer setup for PDF uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `pricelist_${Date.now()}${ext}`);
  }
});
const upload = multer({ storage });

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', database: 'MySQL Hostinger', message: 'Backend is running successfully!' });
});

// -----------------------------------------------------------------------------
// AUTHENTICATION MIDDLEWARE & ROUTES
// -----------------------------------------------------------------------------
const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Unauthorized access' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

app.post('/api/admin/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password required' });
  }

  try {
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    const admins = await query('SELECT * FROM admins WHERE LOWER(email) = LOWER(?) LIMIT 1', [cleanEmail]);
    if (admins.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const admin = admins[0];
    const isMatch = await bcrypt.compare(cleanPassword, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: admin.id, email: admin.email }, JWT_SECRET, { expiresIn: '7d' });
    return res.json({
      success: true,
      token,
      user: { id: admin.id, email: admin.email }
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Login failed due to server error' });
  }
});

app.get('/api/admin/me', authenticateAdmin, (req, res) => {
  res.json({ success: true, user: req.admin });
});

app.post('/api/admin/change-credentials', authenticateAdmin, async (req, res) => {
  const { currentPassword, newEmail, newPassword } = req.body;
  if (!currentPassword) {
    return res.status(400).json({ success: false, message: 'Current password is required' });
  }

  try {
    const admins = await query('SELECT * FROM admins WHERE id = ? LIMIT 1', [req.admin.id]);
    if (admins.length === 0) {
      return res.status(404).json({ success: false, message: 'Admin not found' });
    }

    const admin = admins[0];
    const isMatch = await bcrypt.compare(currentPassword, admin.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Incorrect current password' });
    }

    let updatedEmail = admin.email;
    let updatedPassword = admin.password;

    if (newEmail && newEmail.trim() !== admin.email) {
      updatedEmail = newEmail.trim();
    }
    if (newPassword && newPassword.trim()) {
      updatedPassword = await bcrypt.hash(newPassword.trim(), 10);
    }

    await query('UPDATE admins SET email = ?, password = ? WHERE id = ?', [updatedEmail, updatedPassword, admin.id]);
    const newToken = jwt.sign({ id: admin.id, email: updatedEmail }, JWT_SECRET, { expiresIn: '7d' });

    return res.json({ success: true, message: 'Security credentials updated successfully', token: newToken });
  } catch (err) {
    console.error('Update credentials error:', err);
    return res.status(500).json({ success: false, message: 'Failed to update credentials' });
  }
});

// -----------------------------------------------------------------------------
// PRODUCTS ROUTES
// -----------------------------------------------------------------------------
app.get('/api/products', async (req, res) => {
  try {
    const rows = await query('SELECT * FROM products ORDER BY id ASC');
    const products = rows.map(p => ({
      id: String(p.id),
      product_id: p.product_id,
      name: p.name,
      tamil_name: p.tamil_name || '',
      category: p.category,
      price: String(p.actual_price || p.price || 0),
      actual_price: String(p.actual_price || p.price || 0),
      discount_price: String(p.discount_price || 0),
      content: p.content || p.piece_per_box || '',
      piece_per_box: p.content || p.piece_per_box || '',
      image: p.image || '',
      status: p.status || (p.is_active ? 'Active' : 'Inactive')
    }));
    res.json({ success: true, products });
  } catch (err) {
    console.error('Get products error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch products' });
  }
});

app.post('/api/products', async (req, res) => {
  const { name, tamil_name, category, actual_price, discount_price, content, image, status } = req.body;
  try {
    const prodId = 'PROD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    const result = await query(
      `INSERT INTO products (product_id, name, tamil_name, category, price, actual_price, discount_price, content, piece_per_box, image, status, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        prodId,
        name || '',
        tamil_name || '',
        category || 'General',
        parseFloat(actual_price) || 0,
        parseFloat(actual_price) || 0,
        parseFloat(discount_price) || 0,
        content || '',
        content || '',
        image || '',
        status || 'Active',
        status === 'Inactive' ? 0 : 1
      ]
    );
    res.json({ success: true, id: String(result.insertId), product_id: prodId });
  } catch (err) {
    console.error('Create product error:', err);
    res.status(500).json({ success: false, message: 'Failed to create product' });
  }
});

app.put('/api/products/:id', async (req, res) => {
  const { id } = req.params;
  const { name, tamil_name, category, actual_price, discount_price, content, image, status } = req.body;
  const parsedActual = actual_price !== undefined && actual_price !== null && actual_price !== '' ? parseFloat(actual_price) : null;
  const parsedDiscount = discount_price !== undefined && discount_price !== null && discount_price !== '' ? parseFloat(discount_price) : null;
  const isActiveVal = status !== undefined && status !== null ? (status === 'Inactive' ? 0 : 1) : null;
  try {
    await query(
      `UPDATE products SET 
        name = COALESCE(?, name),
        tamil_name = COALESCE(?, tamil_name),
        category = COALESCE(?, category),
        price = COALESCE(?, price),
        actual_price = COALESCE(?, actual_price),
        discount_price = COALESCE(?, discount_price),
        content = COALESCE(?, content),
        piece_per_box = COALESCE(?, piece_per_box),
        image = COALESCE(?, image),
        status = COALESCE(?, status),
        is_active = COALESCE(?, is_active)
       WHERE id = ?`,
      [
        name ?? null, tamil_name ?? null, category ?? null,
        parsedActual,
        parsedActual,
        parsedDiscount,
        content ?? null, content ?? null, image ?? null, status ?? null,
        isActiveVal, id
      ]
    );
    res.json({ success: true, message: 'Product updated successfully' });
  } catch (err) {
    console.error('Update product error:', err);
    res.status(500).json({ success: false, message: 'Failed to update product' });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await query('DELETE FROM products WHERE id = ?', [id]);
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Delete product error:', err);
    res.status(500).json({ success: false, message: 'Failed to delete product' });
  }
});

// -----------------------------------------------------------------------------
// ORDERS ROUTES
// -----------------------------------------------------------------------------
app.get('/api/admin/orders', async (req, res) => {
  try {
    const orders = await query('SELECT * FROM orders WHERE is_deleted = 0 ORDER BY created_at DESC');
    if (orders.length === 0) {
      return res.json({ success: true, orders: [] });
    }

    const orderIds = orders.map(o => o.order_id);
    const placeholders = orderIds.map(() => '?').join(',');
    const items = await query(`SELECT * FROM order_items WHERE order_id IN (${placeholders})`, orderIds);

    const itemsByOrder = {};
    items.forEach(it => {
      if (!itemsByOrder[it.order_id]) itemsByOrder[it.order_id] = [];
      itemsByOrder[it.order_id].push({
        id: String(it.id),
        name: it.product_name,
        discount_price: Number(it.discount_price),
        qty: Number(it.qty),
        total: Number(it.total)
      });
    });

    const formattedOrders = orders.map(o => ({
      docId: o.order_id,
      id: String(o.id),
      orderId: o.order_id,
      orderNumber: o.order_number,
      name: o.name,
      email: o.email || '',
      phone: o.phone,
      address: o.address,
      paidAmount: Number(o.paid_amount),
      paymentStatus: o.payment_status || 'Pending',
      shippingStatus: o.shipping_status || 'Pending',
      createdAt: o.created_at ? new Date(o.created_at).toISOString() : new Date().toISOString(),
      items: itemsByOrder[o.order_id] || []
    }));

    res.json({ success: true, orders: formattedOrders });
  } catch (err) {
    console.error('Get orders error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch orders' });
  }
});

app.get('/api/orders/track/:orderId', async (req, res) => {
  const { orderId } = req.params;
  try {
    const orders = await query(
      'SELECT * FROM orders WHERE is_deleted = 0 AND (order_id = ? OR phone = ? OR order_number = ?) LIMIT 1',
      [orderId.trim(), orderId.trim(), parseInt(orderId.trim(), 10) || 0]
    );

    if (orders.length === 0) {
      return res.status(404).json({ success: false, message: 'No order found with this ID' });
    }

    const order = orders[0];
    const items = await query('SELECT * FROM order_items WHERE order_id = ?', [order.order_id]);

    const formattedOrder = {
      id: order.order_id,
      orderId: order.order_id,
      orderNumber: order.order_number,
      name: order.name,
      email: order.email || '',
      phone: order.phone,
      address: order.address,
      paidAmount: Number(order.paid_amount),
      paymentStatus: order.payment_status || 'Pending',
      shippingStatus: order.shipping_status || 'Pending',
      createdAt: order.created_at ? new Date(order.created_at).toISOString() : new Date().toISOString(),
      items: items.map(it => ({
        id: String(it.id),
        name: it.product_name,
        discount_price: Number(it.discount_price),
        qty: Number(it.qty),
        total: Number(it.total)
      }))
    };

    res.json({ success: true, order: formattedOrder });
  } catch (err) {
    console.error('Track order error:', err);
    res.status(500).json({ success: false, message: 'Failed to track order' });
  }
});

app.post('/api/orders', async (req, res) => {
  const { name, email, phone, address, items = [], paidAmount } = req.body;
  if (!name || !phone || !address) {
    return res.status(400).json({ success: false, message: 'Missing required order fields' });
  }

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // 1. Generate Order ID (SBA-XXXXXXX)
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let secureOrderId = 'SBA-';
    for (let i = 0; i < 7; i++) {
      secureOrderId += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    // 2. Sequential Order Number
    const [counterRows] = await conn.query("SELECT value FROM settings WHERE key_name = 'orderCounter' FOR UPDATE");
    let currentNumber = 1;
    if (counterRows.length > 0) {
      currentNumber = parseInt(counterRows[0].value, 10) || 1;
    }
    const nextOrderNumber = currentNumber + 1;
    await conn.query("INSERT INTO settings (key_name, value) VALUES ('orderCounter', ?) ON DUPLICATE KEY UPDATE value = ?", [String(nextOrderNumber), String(nextOrderNumber)]);

    // 3. Insert Order
    await conn.query(
      `INSERT INTO orders (order_id, order_number, name, email, phone, address, paid_amount, payment_status, shipping_status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending', 'Pending', NOW())`,
      [secureOrderId, currentNumber, name, email || '', phone, address, parseFloat(paidAmount) || 0]
    );

    // 4. Insert Order Items
    for (const it of items) {
      await conn.query(
        `INSERT INTO order_items (order_id, product_name, discount_price, qty, total)
         VALUES (?, ?, ?, ?, ?)`,
        [secureOrderId, it.name || '', parseFloat(it.discount_price) || 0, parseInt(it.qty, 10) || 1, parseFloat(it.total) || 0]
      );
    }

    await conn.commit();

    // 5. Trigger SMS asynchronously
    try {
      const apiKey = process.env.SMS_API_KEY || 'R6Tc8P1NmMRQpyRj';
      const senderId = process.env.SMS_SENDER_ID || 'SBASVK';
      const baseUrl = process.env.SMS_BASE_URL || 'http://app.mydreamstechnology.in/vb/apikey.php';
      const message = encodeURIComponent(`Hi ${name} ,Thank you for booking with Sri Balaji Pyro Park. Your Order ID ${secureOrderId} and Total amount is ${paidAmount}. Our team will contact you soon. For queries call - 8870379727`);
      const smsUrl = `${baseUrl}?apikey=${apiKey}&senderid=${senderId}&number=${phone}&message=${message}`;
      axios.get(smsUrl).catch(e => console.error('Order SMS error:', e.message));
    } catch (smsErr) {
      console.error('SMS trigger failed:', smsErr);
    }

    res.json({
      success: true,
      orderId: secureOrderId,
      orderNumber: currentNumber,
      message: 'Order placed successfully'
    });
  } catch (err) {
    await conn.rollback();
    console.error('Place order error:', err);
    res.status(500).json({ success: false, message: 'Failed to place order' });
  } finally {
    conn.release();
  }
});

app.put('/api/admin/orders/:orderId/status', async (req, res) => {
  const { orderId } = req.params;
  const { shippingStatus, paymentStatus } = req.body;
  try {
    await query(
      `UPDATE orders SET 
        shipping_status = COALESCE(?, shipping_status),
        payment_status = COALESCE(?, payment_status)
       WHERE order_id = ?`,
      [shippingStatus || null, paymentStatus || null, orderId]
    );
    res.json({ success: true, message: 'Order status updated' });
  } catch (err) {
    console.error('Update order status error:', err);
    res.status(500).json({ success: false, message: 'Failed to update order status' });
  }
});

app.delete('/api/admin/orders/:orderId', async (req, res) => {
  const { orderId } = req.params;
  try {
    // Soft delete to protect data
    await query('UPDATE orders SET is_deleted = 1 WHERE order_id = ?', [orderId]);
    res.json({ success: true, message: 'Order deleted successfully' });
  } catch (err) {
    console.error('Delete order error:', err);
    res.status(500).json({ success: false, message: 'Failed to delete order' });
  }
});

app.post('/api/admin/orders/delete-multiple', async (req, res) => {
  const { orderIds = [] } = req.body;
  if (!orderIds.length) {
    return res.status(400).json({ success: false, message: 'No orders provided' });
  }
  try {
    const placeholders = orderIds.map(() => '?').join(',');
    await query(`UPDATE orders SET is_deleted = 1 WHERE order_id IN (${placeholders})`, orderIds);
    res.json({ success: true, message: `${orderIds.length} orders deleted successfully` });
  } catch (err) {
    console.error('Delete multiple orders error:', err);
    res.status(500).json({ success: false, message: 'Failed to delete orders' });
  }
});

app.get('/api/admin/stats', async (req, res) => {
  try {
    const counts = await query(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN shipping_status = 'Completed' OR shipping_status = 'Delivered' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN shipping_status != 'Completed' AND shipping_status != 'Delivered' THEN 1 ELSE 0 END) as pending,
        SUM(paid_amount) as totalRevenue
      FROM orders
      WHERE is_deleted = 0
    `);
    const prodCount = await query('SELECT COUNT(*) as totalProducts FROM products');
    const firstCount = counts[0] || {};
    res.json({
      success: true,
      stats: {
        total: Number(firstCount.total || 0),
        completed: Number(firstCount.completed || 0),
        pending: Number(firstCount.pending || 0),
        totalRevenue: Number(firstCount.totalRevenue || 0),
        totalProducts: Number((prodCount[0] && prodCount[0].totalProducts) || 0)
      }
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch stats' });
  }
});

// -----------------------------------------------------------------------------
// BLOGS ROUTES
// -----------------------------------------------------------------------------
app.get('/api/blogs', async (req, res) => {
  try {
    const blogs = await query('SELECT * FROM blogs ORDER BY created_at DESC');
    res.json({
      success: true,
      blogs: blogs.map(b => ({
        id: String(b.id),
        title: b.title,
        slug: b.slug,
        content: b.content,
        excerpt: b.excerpt || '',
        image: b.image || '',
        createdAt: b.created_at ? new Date(b.created_at).toISOString() : new Date().toISOString()
      }))
    });
  } catch (err) {
    console.error('Get blogs error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch blogs' });
  }
});

app.post('/api/blogs', async (req, res) => {
  const { title, content, excerpt, image } = req.body;
  try {
    const slug = (title || 'blog').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
    const result = await query(
      'INSERT INTO blogs (title, slug, content, excerpt, image, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
      [title || '', slug, content || '', excerpt || '', image || '']
    );
    res.json({ success: true, id: String(result.insertId) });
  } catch (err) {
    console.error('Create blog error:', err);
    res.status(500).json({ success: false, message: 'Failed to create blog' });
  }
});

app.put('/api/blogs/:id', async (req, res) => {
  const { id } = req.params;
  const { title, content, excerpt, image } = req.body;
  try {
    await query(
      'UPDATE blogs SET title = COALESCE(?, title), content = COALESCE(?, content), excerpt = COALESCE(?, excerpt), image = COALESCE(?, image) WHERE id = ?',
      [title, content, excerpt, image, id]
    );
    res.json({ success: true, message: 'Blog updated successfully' });
  } catch (err) {
    console.error('Update blog error:', err);
    res.status(500).json({ success: false, message: 'Failed to update blog' });
  }
});

app.delete('/api/blogs/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await query('DELETE FROM blogs WHERE id = ?', [id]);
    res.json({ success: true, message: 'Blog deleted successfully' });
  } catch (err) {
    console.error('Delete blog error:', err);
    res.status(500).json({ success: false, message: 'Failed to delete blog' });
  }
});

// -----------------------------------------------------------------------------
// GALLERY & VIDEOS ROUTES
// -----------------------------------------------------------------------------
app.get('/api/gallery', async (req, res) => {
  const { type } = req.query;
  try {
    let sql = 'SELECT * FROM gallery';
    const params = [];
    if (type) {
      sql += ' WHERE type = ?';
      params.push(type);
    }
    sql += ' ORDER BY created_at DESC';
    const items = await query(sql, params);
    res.json({
      success: true,
      items: items.map(item => ({
        id: String(item.id),
        type: item.type || 'photo',
        url: item.url,
        title: item.title || '',
        createdAt: item.created_at ? new Date(item.created_at).toISOString() : new Date().toISOString()
      }))
    });
  } catch (err) {
    console.error('Get gallery error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch gallery' });
  }
});

app.post('/api/gallery', async (req, res) => {
  const { type = 'photo', url, title = '' } = req.body;
  if (!url) return res.status(400).json({ success: false, message: 'URL is required' });
  try {
    const result = await query(
      'INSERT INTO gallery (type, url, title, created_at) VALUES (?, ?, ?, NOW())',
      [type, url, title]
    );
    res.json({ success: true, id: String(result.insertId) });
  } catch (err) {
    console.error('Create gallery error:', err);
    res.status(500).json({ success: false, message: 'Failed to create gallery item' });
  }
});

app.put('/api/gallery/:id', async (req, res) => {
  const { id } = req.params;
  const { title } = req.body;
  try {
    await query('UPDATE gallery SET title = ? WHERE id = ?', [title || '', id]);
    res.json({ success: true, message: 'Gallery item updated successfully' });
  } catch (err) {
    console.error('Update gallery error:', err);
    res.status(500).json({ success: false, message: 'Failed to update gallery item' });
  }
});

app.delete('/api/gallery/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await query('DELETE FROM gallery WHERE id = ?', [id]);
    res.json({ success: true, message: 'Gallery item deleted successfully' });
  } catch (err) {
    console.error('Delete gallery error:', err);
    res.status(500).json({ success: false, message: 'Failed to delete gallery item' });
  }
});

// -----------------------------------------------------------------------------
// SETTINGS & METADATA ROUTES
// -----------------------------------------------------------------------------
app.get('/api/settings', async (req, res) => {
  try {
    const rows = await query('SELECT * FROM settings');
    const settings = {};
    rows.forEach(r => {
      try {
        settings[r.key_name] = JSON.parse(r.value);
      } catch (e) {
        settings[r.key_name] = r.value;
      }
    });

    // Provide default fallback settings
    const defaults = {
      facebook: '',
      instagram: '',
      twitter: '',
      youtube: '',
      whatsapp: '8870379727',
      phone: '8870379727',
      email: 'sribalajipyroparkagencies@gmail.com',
      brandName: 'OUR BRANDS',
      hideSubmitButton: false,
      categoryOrderText: '',
      popupEnabled: true,
      popupTitle: '🎉 Diwali Bookings Open!',
      popupMessage: 'Sri Balaji Agencies welcomes you! Explore authentic Sivakasi crackers directly from licensed manufacturers at wholesale rates. Order online today for fast, secure delivery.',
      popupImage: '',
      popupButtonText: 'Explore Crackers',
      popupButtonLink: '/products',
      popupFont: 'font-jakarta',
      brandImages: [
        "/Brand/brand1.jpg",
        "/Brand/brand2.jpg",
        "/Brand/brand3.jpg",
        "/Brand/brand4.jpg"
      ]
    };

    res.json({ success: true, settings: { ...defaults, ...settings } });
  } catch (err) {
    console.error('Get settings error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch settings' });
  }
});

app.post('/api/settings', async (req, res) => {
  const settingsData = req.body;
  try {
    for (const [key, val] of Object.entries(settingsData)) {
      const stringVal = typeof val === 'object' ? JSON.stringify(val) : String(val);
      await query(
        'INSERT INTO settings (key_name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = ?',
        [key, stringVal, stringVal]
      );
    }
    res.json({ success: true, message: 'Settings saved successfully' });
  } catch (err) {
    console.error('Save settings error:', err);
    res.status(500).json({ success: false, message: 'Failed to save settings' });
  }
});

app.post('/api/upload-pdf', upload.single('pdf'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  res.json({ success: true, url: fileUrl });
});

// -----------------------------------------------------------------------------
// CONTACT FORM ROUTE
// -----------------------------------------------------------------------------
app.post('/api/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  try {
    await query(
      'INSERT INTO contacts (name, email, phone, subject, message, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
      [name || '', email || '', phone || '', subject || '', message || '']
    );
    res.json({ success: true, message: 'Message sent successfully' });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ success: false, message: 'Failed to save contact message' });
  }
});

// -----------------------------------------------------------------------------
// OTP & SMS ROUTES (Preserved from original implementation)
// -----------------------------------------------------------------------------
const otpStore = {};

app.post('/api/send-otp', async (req, res) => {
  const { phone } = req.body;
  if (!phone || phone.length < 10) {
    return res.status(400).json({ success: false, message: 'Invalid phone number' });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[phone] = {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000
  };

  try {
    const apiKey = process.env.SMS_API_KEY || 'R6Tc8P1NmMRQpyRj';
    const senderId = process.env.SMS_SENDER_ID || 'SBASVK';
    const baseUrl = process.env.SMS_BASE_URL || 'http://app.mydreamstechnology.in/vb/apikey.php';
    const message = encodeURIComponent(`${otp} is your OTP for Sri Balaji Pyro Park - Booking. OTP is valid for 5 mins. Do not share this OTP with anyone.`);
    let smsUrl = `${baseUrl}?apikey=${apiKey}&senderid=${senderId}&number=${phone}&message=${message}`;
    if (process.env.SMS_TEMPLATE_ID) {
      smsUrl += `&templateid=${process.env.SMS_TEMPLATE_ID}`;
    }

    await axios.get(smsUrl);
    console.log(`[DEV] Generated OTP for ${phone}: ${otp}`);
    return res.json({ success: true, message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Error sending OTP:', error);
    return res.status(500).json({ success: false, message: 'Failed to send OTP via SMS gateway' });
  }
});

app.post('/api/verify-otp', (req, res) => {
  const { phone, otp } = req.body;
  const record = otpStore[phone];
  if (!record) {
    return res.status(400).json({ success: false, message: 'No OTP requested for this number' });
  }
  if (Date.now() > record.expiresAt) {
    delete otpStore[phone];
    return res.status(400).json({ success: false, message: 'OTP has expired' });
  }
  if (record.otp !== otp) {
    return res.status(400).json({ success: false, message: 'Invalid OTP' });
  }
  delete otpStore[phone];
  return res.json({ success: true, message: 'OTP verified successfully' });
});

app.post('/api/send-order-sms', async (req, res) => {
  const { phone, name, orderId, totalAmount } = req.body;
  if (!phone || phone.length < 10) {
    return res.status(400).json({ success: false, message: 'Invalid phone number' });
  }

  try {
    const apiKey = process.env.SMS_API_KEY || 'R6Tc8P1NmMRQpyRj';
    const senderId = process.env.SMS_SENDER_ID || 'SBASVK';
    const baseUrl = process.env.SMS_BASE_URL || 'http://app.mydreamstechnology.in/vb/apikey.php';
    const message = encodeURIComponent(`Hi ${name} ,Thank you for booking with Sri Balaji Pyro Park. Your Order ID ${orderId} and Total amount is ${totalAmount}. Our team will contact you soon. For queries call - 8870379727`);
    let smsUrl = `${baseUrl}?apikey=${apiKey}&senderid=${senderId}&number=${phone}&message=${message}`;
    await axios.get(smsUrl);
    console.log(`[DEV] Sent Order SMS to ${phone} for Order ID: ${orderId}`);
    return res.json({ success: true, message: 'Order SMS sent successfully' });
  } catch (error) {
    console.error('Error sending Order SMS:', error);
    return res.status(500).json({ success: false, message: 'Failed to send Order SMS' });
  }
});

// Start server
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`[Server] Running on port ${PORT} connected to Hostinger MySQL`);
  });
}

module.exports = app;
