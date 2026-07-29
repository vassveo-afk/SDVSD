import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { INITIAL_PRODUCTS, INITIAL_STORE_SETTINGS } from './src/data/mockData';
import { Order, Product, StoreSettings } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// In-Memory / File Storage setup
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

interface LocalDatabase {
  products: Product[];
  orders: Order[];
  settings: StoreSettings;
}

function loadDatabase(): LocalDatabase {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const data = JSON.parse(raw);
      return {
        products: data.products || INITIAL_PRODUCTS,
        orders: data.orders || [],
        settings: data.settings || INITIAL_STORE_SETTINGS,
      };
    }
  } catch (err) {
    console.error('Error loading database file, initializing defaults:', err);
  }

  const initialDb: LocalDatabase = {
    products: INITIAL_PRODUCTS,
    orders: [
      {
        id: 'LH-2026-0001',
        createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
        customerName: 'Kenza Bennani',
        phone: '0661234567',
        whatsapp: '0661234567',
        city: 'Casablanca',
        address: '14 Boulevard d Anfa, Appt 5',
        district: 'Anfa',
        notes: 'SVP livreur appeler avant de venir',
        items: [
          {
            productId: 'prod-1',
            productName: 'Parure de Lit Royal en Satin de Coton 300 Fils',
            variantColor: 'Beige Sable',
            variantSize: '180x200 cm (Queen Size)',
            quantity: 1,
            unitPrice: 590,
            image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
          },
        ],
        subtotal: 590,
        shippingCost: 0,
        total: 590,
        paymentMethod: 'Paiement à la livraison (COD)',
        orderStatus: 'À confirmer',
        confirmationStatus: 'En attente',
        source: 'Site Web (Mobile)',
        sheetsSynced: true,
      },
      {
        id: 'LH-2026-0002',
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        customerName: 'Yassine El Amrani',
        phone: '0707890123',
        whatsapp: '0707890123',
        city: 'Rabat',
        address: '22 Avenue Hassan II',
        district: 'Agdal',
        notes: '',
        items: [
          {
            productId: 'prod-3',
            productName: 'Pack 4 Serviettes de Bain Coton Égyptien 650g/m²',
            variantColor: 'Blanc Hôtelier',
            variantSize: 'Pack Standard (2x 70x140cm + 2x 50x90cm)',
            quantity: 1,
            unitPrice: 340,
            image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
          },
        ],
        subtotal: 340,
        shippingCost: 25,
        total: 365,
        paymentMethod: 'Paiement à la livraison (COD)',
        orderStatus: 'Confirmée',
        confirmationStatus: 'Confirmé WhatsApp',
        source: 'Site Web (Desktop)',
        sheetsSynced: true,
      },
    ],
    settings: INITIAL_STORE_SETTINGS,
  };
  saveDatabase(initialDb);
  return initialDb;
}

function saveDatabase(db: LocalDatabase) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving database:', err);
  }
}

let db = loadDatabase();

// Google Sheets Webhook Sender Helper
async function syncOrderToGoogleSheets(order: Order, webhookUrl: string): Promise<boolean> {
  if (!webhookUrl || !webhookUrl.trim().startsWith('http')) {
    console.log('No valid Google Sheets Webhook URL configured.');
    return false;
  }

  try {
    const itemsSummary = order.items
      .map((i) => `${i.productName} (${i.variantColor}, ${i.variantSize}) x${i.quantity}`)
      .join(' | ');

    const payload = {
      orderId: order.id,
      date: new Date(order.createdAt).toLocaleDateString('fr-FR'),
      time: new Date(order.createdAt).toLocaleTimeString('fr-FR'),
      customerName: order.customerName,
      phone: order.phone,
      whatsapp: order.whatsapp || order.phone,
      city: order.city,
      address: `${order.address}${order.district ? ', ' + order.district : ''}`,
      products: itemsSummary,
      variants: order.items.map((i) => `${i.variantColor} / ${i.variantSize}`).join(', '),
      quantity: order.items.reduce((acc, item) => acc + item.quantity, 0),
      subtotal: `${order.subtotal} DH`,
      shipping: `${order.shippingCost} DH`,
      total: `${order.total} DH`,
      paymentMethod: order.paymentMethod,
      orderStatus: order.orderStatus,
      confirmationStatus: order.confirmationStatus,
      source: order.source,
      notes: order.notes || '',
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      console.log(`Order ${order.id} successfully synced to Google Sheets.`);
      return true;
    } else {
      console.warn(`Google Sheets webhook returned status ${response.status}`);
      return false;
    }
  } catch (err) {
    console.error(`Failed to trigger Google Sheets webhook for ${order.id}:`, err);
    return false;
  }
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

// GET /api/health
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', store: db.settings.storeName, time: new Date().toISOString() });
});

// GET /api/products
app.get('/api/products', (req, res) => {
  res.json(db.products);
});

// POST /api/products
app.post('/api/products', (req, res) => {
  const newProduct: Product = {
    ...req.body,
    id: `prod-${Date.now()}`,
    rating: req.body.rating || 5.0,
    reviewCount: req.body.reviewCount || 0,
  };
  db.products.unshift(newProduct);
  saveDatabase(db);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id
app.put('/api/products/:id', (req, res) => {
  const index = db.products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }
  db.products[index] = { ...db.products[index], ...req.body };
  saveDatabase(db);
  res.json(db.products[index]);
});

// DELETE /api/products/:id
app.delete('/api/products/:id', (req, res) => {
  db.products = db.products.filter((p) => p.id !== req.params.id);
  saveDatabase(db);
  res.json({ success: true });
});

// GET /api/orders
app.get('/api/orders', (req, res) => {
  res.json(db.orders);
});

// POST /api/orders - Create New COD Order
app.post('/api/orders', async (req, res) => {
  try {
    const { customerName, phone, whatsapp, city, address, district, notes, items, source } = req.body;

    if (!customerName || !phone || !city || !address || !items || items.length === 0) {
      return res.status(400).json({ error: 'Veuillez remplir tous les champs obligatoires (Nom, Téléphone, Ville, Adresse).' });
    }

    // Clean phone number
    const cleanPhone = phone.replace(/\s+/g, '').replace(/[^0-9+]/g, '');

    // Anti-fraud / Duplicate Order Check
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    const existingRecentOrder = db.orders.find(
      (o) => o.phone.replace(/\s+/g, '') === cleanPhone && new Date(o.createdAt) > tenMinutesAgo
    );

    const isDuplicate = !!existingRecentOrder;

    // Check city shipping fee
    const cityConfig = db.settings.shippingConfigs.find(
      (c) => c.city.toLowerCase() === city.toLowerCase()
    );
    const shippingFee = cityConfig ? cityConfig.fee : db.settings.defaultShippingFee;

    // Calculate subtotal
    const subtotal = items.reduce((acc: number, item: any) => acc + item.unitPrice * item.quantity, 0);

    // Free shipping threshold check
    const finalShippingCost = subtotal >= db.settings.freeShippingThreshold ? 0 : shippingFee;
    const total = subtotal + finalShippingCost;

    // Generate Order ID (e.g. LH-2026-0842)
    const orderNumber = String(db.orders.length + 101).padStart(4, '0');
    const orderId = `LH-2026-${orderNumber}`;

    const newOrder: Order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: cleanPhone,
      whatsapp: whatsapp ? whatsapp.replace(/\s+/g, '') : cleanPhone,
      city: city.trim(),
      address: address.trim(),
      district: district ? district.trim() : '',
      notes: notes ? notes.trim() : '',
      items,
      subtotal,
      shippingCost: finalShippingCost,
      total,
      paymentMethod: 'Paiement à la livraison (COD)',
      orderStatus: 'Nouvelle commande',
      confirmationStatus: 'En attente',
      source: source || 'Site Web (Direct)',
      isDuplicate,
      isSuspicious: isDuplicate,
      sheetsSynced: false,
    };

    db.orders.unshift(newOrder);

    // Auto-sync to Google Sheets if URL configured
    if (db.settings.googleSheetsWebhookUrl && db.settings.enableAutoSyncSheets) {
      const synced = await syncOrderToGoogleSheets(newOrder, db.settings.googleSheetsWebhookUrl);
      newOrder.sheetsSynced = synced;
    }

    saveDatabase(db);

    res.status(201).json({
      success: true,
      order: newOrder,
      message: 'Commande enregistrée avec succès !',
    });
  } catch (err: any) {
    console.error('Error creating order:', err);
    res.status(500).json({ error: 'Une erreur est survenue lors de l enregistrement de la commande.' });
  }
});

// PUT /api/orders/:id/status
app.put('/api/orders/:id/status', async (req, res) => {
  const { id } = req.params;
  const { orderStatus, confirmationStatus } = req.body;

  const orderIndex = db.orders.findIndex((o) => o.id === id);
  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Commande introuvable.' });
  }

  if (orderStatus) db.orders[orderIndex].orderStatus = orderStatus;
  if (confirmationStatus) db.orders[orderIndex].confirmationStatus = confirmationStatus;

  saveDatabase(db);

  // Sync update to Google Sheets if configured
  if (db.settings.googleSheetsWebhookUrl) {
    syncOrderToGoogleSheets(db.orders[orderIndex], db.settings.googleSheetsWebhookUrl);
  }

  res.json(db.orders[orderIndex]);
});

// POST /api/orders/sync-sheets - Manual or batch sync to Google Sheets
app.post('/api/orders/sync-sheets', async (req, res) => {
  const { webhookUrl, orderId } = req.body;
  const urlToUse = webhookUrl || db.settings.googleSheetsWebhookUrl;

  if (!urlToUse) {
    return res.status(400).json({ error: 'Aucune URL de Webhook Google Sheets configurée.' });
  }

  if (orderId) {
    const targetOrder = db.orders.find((o) => o.id === orderId);
    if (!targetOrder) return res.status(404).json({ error: 'Commande introuvable' });

    const synced = await syncOrderToGoogleSheets(targetOrder, urlToUse);
    if (synced) {
      targetOrder.sheetsSynced = true;
      saveDatabase(db);
    }
    return res.json({ success: synced, orderId });
  }

  // Batch sync unsynced orders
  let count = 0;
  for (const ord of db.orders) {
    const ok = await syncOrderToGoogleSheets(ord, urlToUse);
    if (ok) {
      ord.sheetsSynced = true;
      count++;
    }
  }

  saveDatabase(db);
  res.json({ success: true, syncedCount: count });
});

// GET /api/settings
app.get('/api/settings', (req, res) => {
  res.json(db.settings);
});

// PUT /api/settings
app.put('/api/settings', (req, res) => {
  db.settings = { ...db.settings, ...req.body };
  saveDatabase(db);
  res.json(db.settings);
});

// GET /api/analytics
app.get('/api/analytics', (req, res) => {
  const totalOrders = db.orders.length;
  const totalRevenue = db.orders.reduce((acc, o) => (o.orderStatus !== 'Annulée' && o.orderStatus !== 'Refusée' ? acc + o.total : acc), 0);
  const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / Math.max(totalOrders, 1)) : 0;

  const ordersByCity: Record<string, number> = {};
  const ordersByStatus: Record<string, number> = {};
  const productSalesMap: Record<string, { name: string; quantity: number; revenue: number }> = {};

  db.orders.forEach((o) => {
    ordersByCity[o.city] = (ordersByCity[o.city] || 0) + 1;
    ordersByStatus[o.orderStatus] = (ordersByStatus[o.orderStatus] || 0) + 1;

    o.items.forEach((item) => {
      if (!productSalesMap[item.productId]) {
        productSalesMap[item.productId] = { name: item.productName, quantity: 0, revenue: 0 };
      }
      productSalesMap[item.productId].quantity += item.quantity;
      productSalesMap[item.productId].revenue += item.unitPrice * item.quantity;
    });
  });

  const topProducts = Object.values(productSalesMap)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const confirmedCount = db.orders.filter((o) => o.orderStatus === 'Confirmée' || o.orderStatus === 'Expédiée' || o.orderStatus === 'Livrée').length;
  const conversionRate = totalOrders > 0 ? Math.round((confirmedCount / totalOrders) * 100) : 0;

  res.json({
    totalOrders,
    totalRevenue,
    avgOrderValue,
    conversionRate,
    ordersByCity,
    ordersByStatus,
    topProducts,
  });
});

// SEO Routes: sitemap.xml & robots.txt
app.get('/sitemap.xml', (req, res) => {
  res.setHeader('Content-Type', 'text/xml');
  const domain = process.env.APP_URL || 'https://linenshome.ma';
  const urls = [
    '/',
    '/#boutique',
    '/#categories',
    '/#about',
    '/#faq',
    ...db.products.map((p) => `/#produit-${p.id}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
    .map(
      (path) => `
    <url>
      <loc>${domain}${path}</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>daily</changefreq>
      <priority>0.8</priority>
    </url>`
    )
    .join('')}
</urlset>`;
  res.send(xml);
});

app.get('/robots.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain');
  res.send(`User-agent: *
Allow: /
Sitemap: ${(process.env.APP_URL || 'https://linenshome.ma')}/sitemap.xml
`);
});

// ----------------------------------------------------
// VITE / STATIC SERVING
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Linens Home Store] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
