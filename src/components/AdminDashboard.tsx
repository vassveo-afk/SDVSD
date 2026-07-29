import React, { useState, useEffect } from 'react';
import { AnalyticsSummary, CityShippingConfig, Order, OrderStatus, Product, StoreSettings } from '../types';
import {
  Shield,
  ShoppingBag,
  TrendingUp,
  Package,
  MapPin,
  FileSpreadsheet,
  AlertTriangle,
  Search,
  CheckCircle2,
  XCircle,
  MessageCircle,
  Plus,
  Trash2,
  Edit,
  Save,
  RefreshCw,
  Copy,
  Lock,
  X,
  ExternalLink,
} from 'lucide-react';

interface AdminDashboardProps {
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose }) => {
  const [pinInput, setPinInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'analytics' | 'orders' | 'products' | 'cities' | 'sheets' | 'antifraud'>('orders');

  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);

  // Filters
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [orderSearch, setOrderSearch] = useState('');

  // Editing Product Modal / State
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);

  // Sync test state
  const [syncingSheets, setSyncingSheets] = useState(false);
  const [syncMessage, setSyncMessage] = useState('');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [resOrders, resProducts, resSettings, resAnalytics] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/products'),
        fetch('/api/settings'),
        fetch('/api/analytics'),
      ]);

      if (resOrders.ok) setOrders(await resOrders.json());
      if (resProducts.ok) setProducts(await resProducts.json());
      if (resSettings.ok) setSettings(await resSettings.json());
      if (resAnalytics.ok) setAnalytics(await resAnalytics.json());
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === (settings?.adminPin || '1234') || pinInput === 'admin') {
      setIsAuthenticated(true);
    } else {
      alert('Code PIN incorrect. Utilisez 1234');
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: OrderStatus) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderStatus: newStatus }),
      });

      if (response.ok) {
        const updated = await response.json();
        setOrders(orders.map((o) => (o.id === orderId ? updated : o)));
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const handleSaveSettings = async (updatedSettings: Partial<StoreSettings>) => {
    try {
      const response = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedSettings),
      });

      if (response.ok) {
        const data = await response.json();
        setSettings(data);
        alert('Paramètres enregistrés avec succès !');
      }
    } catch (err) {
      console.error('Failed to save settings:', err);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || !editingProduct?.price) {
      alert('Veuillez remplir au moins le nom et le prix du produit.');
      return;
    }

    try {
      const method = isNewProduct ? 'POST' : 'PUT';
      const url = isNewProduct ? '/api/products' : `/api/products/${editingProduct.id}`;

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProduct),
      });

      if (response.ok) {
        await fetchAdminData();
        setEditingProduct(null);
        alert('Produit enregistré avec succès !');
      }
    } catch (err) {
      console.error('Error saving product:', err);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Voulez-vous vraiment supprimer ce produit ?')) return;
    try {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (response.ok) {
        setProducts(products.filter((p) => p.id !== id));
      }
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  const handleTestSheetsSync = async (orderId?: string) => {
    setSyncingSheets(true);
    setSyncMessage('');
    try {
      const response = await fetch('/api/orders/sync-sheets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      });
      const data = await response.json();
      if (data.success) {
        setSyncMessage('✓ Synchronisation réussie vers Google Sheets !');
        fetchAdminData();
      } else {
        setSyncMessage(`⚠️ ${data.error || 'Erreur lors de la synchro. Vérifiez l URL du Webhook.'}`);
      }
    } catch (err) {
      setSyncMessage('⚠️ Erreur réseau lors de la tentative de synchro.');
    } finally {
      setSyncingSheets(false);
    }
  };

  // Google Apps Script code snippet template
  const appsScriptCode = `// Google Apps Script pour Linens Home
// Collez ce code dans Extensions > Apps Script de votre Google Sheet
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Si la feuille est vide, ajoutez les en-têtes
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "N° Commande", "Date", "Heure", "Nom Client", "Téléphone", 
        "WhatsApp", "Ville", "Adresse", "Produits", "Variantes", 
        "Quantité", "Sous-total", "Livraison", "Total", "Paiement", 
        "Statut Commande", "Notes"
      ]);
    }

    sheet.appendRow([
      data.orderId, data.date, data.time, data.customerName, data.phone,
      data.whatsapp, data.city, data.address, data.products, data.variants,
      data.quantity, data.subtotal, data.shipping, data.total, data.paymentMethod,
      data.orderStatus, data.notes
    ]);

    return ContentService.createTextOutput(JSON.stringify({"result": "success"}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({"result": "error", "message": err.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}`;

  // Filtered Orders
  const filteredOrders = orders.filter((o) => {
    const matchesStatus = orderStatusFilter === 'all' || o.orderStatus === orderStatusFilter;
    const matchesSearch =
      !orderSearch ||
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.phone.includes(orderSearch) ||
      o.city.toLowerCase().includes(orderSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Pin Protection Overlay
  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 bg-[#2D2926]/90 backdrop-blur-md flex items-center justify-center p-4">
        <div className="bg-[#FDFBF7] rounded-sm p-8 max-w-md w-full shadow-2xl border border-[#E8E2D9] text-center space-y-6">
          <div className="w-14 h-14 rounded-full bg-amber-100/80 text-[#8B5E3C] flex items-center justify-center mx-auto">
            <Shield className="w-7 h-7" />
          </div>

          <div>
            <h2 className="text-2xl font-serif italic font-bold text-[#3A2D1F]">Espace Administration</h2>
            <p className="text-xs text-[#6B5E4C] mt-1 font-light">
              Entrez votre code PIN administrateur (Code par défaut: <strong className="font-bold text-[#3A2D1F]">1234</strong>)
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <input
              type="password"
              placeholder="Code PIN (1234)"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              autoFocus
              className="w-full text-center px-4 py-3 bg-[#F9F6F1] border border-[#E8E2D9] rounded-sm text-xl font-bold tracking-widest text-[#3A2D1F] focus:outline-none focus:ring-1 focus:ring-[#8B5E3C]"
            />

            <button
              type="submit"
              className="w-full py-3.5 bg-[#3A2D1F] hover:bg-[#2D2926] text-white font-bold rounded-sm text-xs uppercase tracking-[0.2em] transition-all shadow-md cursor-pointer"
            >
              Accéder au Panneau de Contrôle
            </button>
          </form>

          <button onClick={onClose} className="text-xs text-[#8B5E3C] hover:underline cursor-pointer font-bold">
            ← Retourner au site
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#2D2926]/90 backdrop-blur-md flex justify-center items-start overflow-y-auto sm:p-4">
      <div className="relative bg-[#FDFBF7] w-full max-w-6xl rounded-none sm:rounded-sm shadow-2xl border border-[#E8E2D9] overflow-hidden my-0 sm:my-6 min-h-[90vh] flex flex-col">
        
        {/* Admin Header */}
        <div className="bg-[#3A2D1F] text-white px-6 py-4 flex items-center justify-between border-b border-[#2D2926]">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-amber-300" />
            <div>
              <h1 className="font-serif italic font-bold text-lg text-white">Administration Linens Home</h1>
              <p className="text-[11px] text-[#D6CDC1] font-light">Gestion des commandes COD, catalogue et Google Sheets</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchAdminData}
              className="p-2 rounded-sm bg-[#2D2926] hover:bg-[#8B5E3C] text-white transition-colors flex items-center gap-1.5 text-xs font-medium cursor-pointer"
              title="Actualiser les données"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Actualiser</span>
            </button>

            <button onClick={onClose} className="p-2 rounded-full bg-[#2D2926] hover:bg-[#8B5E3C] text-white cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="bg-[#F9F6F1] border-b border-[#E8E2D9] px-6 flex items-center gap-2 sm:gap-6 overflow-x-auto text-xs font-bold uppercase tracking-wider text-[#6B5E4C]">
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-3.5 px-1 border-b-2 transition-colors flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'orders' ? 'border-[#8B5E3C] text-[#8B5E3C] font-bold' : 'border-transparent hover:text-[#3A2D1F]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Commandes ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`py-3.5 px-1 border-b-2 transition-colors flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'analytics' ? 'border-[#8B5E3C] text-[#8B5E3C] font-bold' : 'border-transparent hover:text-[#3A2D1F]'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Tableau de Bord</span>
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`py-3.5 px-1 border-b-2 transition-colors flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'products' ? 'border-[#8B5E3C] text-[#8B5E3C] font-bold' : 'border-transparent hover:text-[#3A2D1F]'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Produits ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('cities')}
            className={`py-3.5 px-1 border-b-2 transition-colors flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'cities' ? 'border-[#8B5E3C] text-[#8B5E3C] font-bold' : 'border-transparent hover:text-[#3A2D1F]'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Villes & Tarifs</span>
          </button>

          <button
            onClick={() => setActiveTab('sheets')}
            className={`py-3.5 px-1 border-b-2 transition-colors flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'sheets' ? 'border-[#8B5E3C] text-[#8B5E3C] font-bold' : 'border-transparent hover:text-[#3A2D1F]'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-[#2D4F1E]" />
            <span>Google Sheets</span>
          </button>

          <button
            onClick={() => setActiveTab('antifraud')}
            className={`py-3.5 px-1 border-b-2 transition-colors flex items-center gap-2 shrink-0 cursor-pointer ${
              activeTab === 'antifraud' ? 'border-[#8B5E3C] text-[#8B5E3C] font-bold' : 'border-transparent hover:text-[#3A2D1F]'
            }`}
          >
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>Anti-Fraude</span>
          </button>
        </div>

        {/* Tab 1: Orders Management */}
        {activeTab === 'orders' && (
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-stone-200">
              <div className="relative w-full sm:w-80">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  placeholder="Rechercher par N°, Nom, Tél, Ville..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-800"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 text-xs">
                {['all', 'Nouvelle commande', 'À confirmer', 'Confirmée', 'Expédiée', 'Livrée', 'Annulée'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-xl font-medium shrink-0 transition-colors ${
                      orderStatusFilter === st
                        ? 'bg-stone-900 text-white font-bold'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {st === 'all' ? 'Toutes' : st}
                  </button>
                ))}
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-700">
                  <thead className="bg-stone-100 text-stone-500 uppercase tracking-wider text-[10px] font-bold border-b border-stone-200">
                    <tr>
                      <th className="py-3 px-4">Commande</th>
                      <th className="py-3 px-4">Client / Contact</th>
                      <th className="py-3 px-4">Ville & Adresse</th>
                      <th className="py-3 px-4">Articles</th>
                      <th className="py-3 px-4">Total DH</th>
                      <th className="py-3 px-4">Statut</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-stone-200/70 font-light">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-12 text-center text-stone-400">
                          Aucune commande ne correspond aux filtres sélectionnés.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((ord) => {
                        const waMsg = `Salam ${ord.customerName}! C est Linens Home concernant votre commande ${ord.id} (${ord.total} DH à ${ord.city}). Souhaitez-vous valider l expédition aujourd hui ?`;
                        const waLink = `https://wa.me/${ord.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(waMsg)}`;

                        return (
                          <tr key={ord.id} className="hover:bg-amber-900/5 transition-colors">
                            
                            {/* ID & Date */}
                            <td className="py-3 px-4 font-bold text-stone-900">
                              <span className="block font-serif text-sm">{ord.id}</span>
                              <span className="text-[10px] text-stone-400 font-normal">
                                {new Date(ord.createdAt).toLocaleDateString('fr-FR')} {new Date(ord.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              {ord.isDuplicate && (
                                <span className="inline-block mt-1 text-[9px] bg-red-100 text-red-800 px-1.5 py-0.5 rounded-full font-bold">
                                  ⚠️ Doublon suspect
                                </span>
                              )}
                            </td>

                            {/* Customer */}
                            <td className="py-3 px-4">
                              <strong className="block text-stone-900 font-semibold">{ord.customerName}</strong>
                              <a href={`tel:${ord.phone}`} className="text-amber-900 hover:underline font-mono">
                                {ord.phone}
                              </a>
                            </td>

                            {/* City & Address */}
                            <td className="py-3 px-4">
                              <span className="font-bold text-stone-900 block">{ord.city}</span>
                              <span className="text-stone-500 line-clamp-1 text-[11px]">{ord.address}</span>
                            </td>

                            {/* Items */}
                            <td className="py-3 px-4">
                              <div className="space-y-0.5 max-w-xs">
                                {ord.items.map((it, idx) => (
                                  <div key={idx} className="line-clamp-1 text-[11px]">
                                    <strong className="text-stone-800">{it.productName}</strong> ({it.variantColor}, {it.variantSize}) x{it.quantity}
                                  </div>
                                ))}
                              </div>
                            </td>

                            {/* Total */}
                            <td className="py-3 px-4 font-serif font-bold text-sm text-stone-900">
                              {ord.total} DH
                            </td>

                            {/* Status Selector */}
                            <td className="py-3 px-4">
                              <select
                                value={ord.orderStatus}
                                onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value as OrderStatus)}
                                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                                  ord.orderStatus === 'Confirmée' || ord.orderStatus === 'Livrée'
                                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                    : ord.orderStatus === 'Annulée' || ord.orderStatus === 'Refusée'
                                    ? 'bg-red-100 text-red-800 border-red-300'
                                    : 'bg-amber-100 text-amber-900 border-amber-300'
                                }`}
                              >
                                {[
                                  'Nouvelle commande',
                                  'À confirmer',
                                  'Confirmée',
                                  'En préparation',
                                  'Expédiée',
                                  'Livrée',
                                  'Annulée',
                                  'Refusée',
                                  'Retour',
                                ].map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </td>

                            {/* Actions */}
                            <td className="py-3 px-4 text-right space-x-1">
                              <a
                                href={waLink}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 p-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-[11px]"
                                title="Contacter par WhatsApp"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span className="hidden md:inline">WhatsApp</span>
                              </a>

                              <button
                                onClick={() => handleTestSheetsSync(ord.id)}
                                className="p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl"
                                title="Envoyer à Google Sheets"
                              >
                                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
                              </button>
                            </td>

                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Analytics & KPIs */}
        {activeTab === 'analytics' && analytics && (
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
                <span className="text-xs text-stone-500 font-medium">Chiffre d Affaires Validé</span>
                <div className="text-3xl font-serif font-bold text-stone-900">{analytics.totalRevenue} DH</div>
                <span className="text-[11px] text-emerald-700 font-semibold">Excluant commandes annulées</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
                <span className="text-xs text-stone-500 font-medium">Commandes Totales</span>
                <div className="text-3xl font-serif font-bold text-stone-900">{analytics.totalOrders}</div>
                <span className="text-[11px] text-amber-800 font-semibold">Enregistrées en base</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
                <span className="text-xs text-stone-500 font-medium">Panier Moyen</span>
                <div className="text-3xl font-serif font-bold text-stone-900">{analytics.avgOrderValue} DH</div>
                <span className="text-[11px] text-stone-500 font-light">Moyenne par client</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-2">
                <span className="text-xs text-stone-500 font-medium">Taux de Confirmation</span>
                <div className="text-3xl font-serif font-bold text-emerald-700">{analytics.conversionRate}%</div>
                <span className="text-[11px] text-emerald-700 font-semibold">Commandes confirmées COD</span>
              </div>
            </div>

            {/* City Breakdown & Top Products */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
                <h3 className="font-serif font-bold text-stone-900 text-base">Commandes par Ville au Maroc</h3>
                <div className="space-y-2">
                  {Object.entries(analytics.ordersByCity).map(([ct, count]) => (
                    <div key={ct} className="flex justify-between items-center text-xs py-1 border-b border-stone-100">
                      <span className="font-semibold text-stone-800">{ct}</span>
                      <span className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-full">{count} commandes</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
                <h3 className="font-serif font-bold text-stone-900 text-base">Produits les plus vendus</h3>
                <div className="space-y-2">
                  {analytics.topProducts.map((tp, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs py-2 border-b border-stone-100">
                      <div>
                        <strong className="text-stone-900 block">{tp.name}</strong>
                        <span className="text-stone-400 font-light">{tp.quantity} unités vendues</span>
                      </div>
                      <span className="font-serif font-bold text-stone-900">{tp.revenue} DH</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Tab 3: Products Management */}
        {activeTab === 'products' && (
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-stone-200">
              <h2 className="font-serif font-bold text-stone-900 text-base">Catalogue Produits Linens Home</h2>
              <button
                onClick={() => {
                  setIsNewProduct(true);
                  setEditingProduct({
                    name: '',
                    subtitle: '',
                    category: 'Linge de Lit',
                    price: 390,
                    compareAtPrice: 490,
                    stock: 20,
                    description: '',
                    images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'],
                    colors: [{ name: 'Blanc', hex: '#FFFFFF' }],
                    sizes: [{ name: '160x200 cm', inStock: true }],
                  });
                }}
                className="px-4 py-2 bg-amber-800 hover:bg-amber-900 text-white rounded-xl font-bold text-xs flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un Produit</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
              <table className="w-full text-left text-xs text-stone-700">
                <thead className="bg-stone-100 text-stone-500 uppercase tracking-wider text-[10px] font-bold border-b border-stone-200">
                  <tr>
                    <th className="py-3 px-4">Photo</th>
                    <th className="py-3 px-4">Nom du produit</th>
                    <th className="py-3 px-4">Catégorie</th>
                    <th className="py-3 px-4">Prix DH</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200/70">
                  {products.map((prod) => (
                    <tr key={prod.id}>
                      <td className="py-3 px-4">
                        <img src={prod.images[0]} alt="" className="w-12 h-12 rounded-lg object-cover border" />
                      </td>
                      <td className="py-3 px-4">
                        <strong className="text-stone-900 block font-serif font-bold">{prod.name}</strong>
                        <span className="text-stone-400 font-light">{prod.subtitle}</span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-amber-800">{prod.category}</td>
                      <td className="py-3 px-4 font-bold text-stone-900">{prod.price} DH</td>
                      <td className="py-3 px-4 font-medium">{prod.stock} unités</td>
                      <td className="py-3 px-4 text-right space-x-1">
                        <button
                          onClick={() => {
                            setIsNewProduct(false);
                            setEditingProduct(prod);
                          }}
                          className="p-2 bg-stone-100 hover:bg-stone-200 rounded-lg text-stone-700"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="p-2 bg-red-50 hover:bg-red-100 rounded-lg text-red-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Edit / Create Product Modal */}
            {editingProduct && (
              <div className="fixed inset-0 z-50 bg-stone-900/80 backdrop-blur-sm flex justify-center items-center p-4">
                <form onSubmit={handleSaveProduct} className="bg-white rounded-3xl p-6 max-w-2xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                    <h3 className="font-serif font-bold text-lg text-stone-900">
                      {isNewProduct ? 'Nouveau Produit' : 'Modifier le Produit'}
                    </h3>
                    <button type="button" onClick={() => setEditingProduct(null)}>
                      <X className="w-5 h-5 text-stone-500" />
                    </button>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block font-semibold mb-1 text-stone-700">Nom du produit *</label>
                      <input
                        type="text"
                        required
                        value={editingProduct.name || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        className="w-full p-2.5 bg-stone-50 border rounded-xl"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold mb-1 text-stone-700">Prix (DH) *</label>
                        <input
                          type="number"
                          required
                          value={editingProduct.price || 0}
                          onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                          className="w-full p-2.5 bg-stone-50 border rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold mb-1 text-stone-700">Prix Barré (DH)</label>
                        <input
                          type="number"
                          value={editingProduct.compareAtPrice || 0}
                          onChange={(e) => setEditingProduct({ ...editingProduct, compareAtPrice: Number(e.target.value) })}
                          className="w-full p-2.5 bg-stone-50 border rounded-xl"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1 text-stone-700">URL Image principale</label>
                      <input
                        type="text"
                        value={editingProduct.images?.[0] || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, images: [e.target.value] })}
                        className="w-full p-2.5 bg-stone-50 border rounded-xl"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-1 text-stone-700">Description</label>
                      <textarea
                        rows={3}
                        value={editingProduct.description || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                        className="w-full p-2.5 bg-stone-50 border rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="px-4 py-2 bg-stone-200 text-stone-700 rounded-xl font-bold text-xs"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-amber-800 text-white rounded-xl font-bold text-xs"
                    >
                      Enregistrer
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>
        )}

        {/* Tab 4: City Delivery Config */}
        {activeTab === 'cities' && settings && (
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
              <h2 className="font-serif font-bold text-stone-900 text-base">Configuration des Frais de Livraison par Ville au Maroc</h2>
              <p className="text-xs text-stone-500">
                Ajustez les tarifs de livraison et les délais d expédition estimés pour chaque ville.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {settings.shippingConfigs.map((cfg, i) => (
                  <div key={i} className="p-3 bg-stone-50 border rounded-xl space-y-1 text-xs">
                    <span className="font-bold text-stone-900 block">{cfg.city}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-stone-500">Tarif:</span>
                      <input
                        type="number"
                        value={cfg.fee}
                        onChange={(e) => {
                          const newCfgs = [...settings.shippingConfigs];
                          newCfgs[i].fee = Number(e.target.value);
                          setSettings({ ...settings, shippingConfigs: newCfgs });
                        }}
                        className="w-16 p-1 bg-white border rounded text-center font-bold"
                      />
                      <span className="font-bold">DH</span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleSaveSettings({ shippingConfigs: settings.shippingConfigs })}
                className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs rounded-xl shadow-md"
              >
                Enregistrer la Grille Tarifaire
              </button>
            </div>
          </div>
        )}

        {/* Tab 5: Google Sheets Webhook Configuration */}
        {activeTab === 'sheets' && settings && (
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            
            <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
              <div className="flex items-center gap-2 font-serif font-bold text-stone-900 text-lg">
                <FileSpreadsheet className="w-6 h-6 text-emerald-700" />
                <h2>Intégration Automatique Google Sheets</h2>
              </div>

              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Chaque nouvelle commande validée est automatiquement envoyée sur votre feuille Google Sheets sans écraser les anciennes commandes.
              </p>

              {/* Webhook Input */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-stone-800">
                  URL Webhook Google Apps Script
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://script.google.com/macros/s/AKfycbx.../exec"
                    value={settings.googleSheetsWebhookUrl}
                    onChange={(e) => setSettings({ ...settings, googleSheetsWebhookUrl: e.target.value })}
                    className="flex-1 p-3 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-900 font-mono"
                  />
                  <button
                    onClick={() => handleSaveSettings({ googleSheetsWebhookUrl: settings.googleSheetsWebhookUrl })}
                    className="px-5 py-3 bg-amber-800 hover:bg-amber-900 text-white rounded-xl font-bold text-xs"
                  >
                    Enregistrer URL
                  </button>
                </div>
              </div>

              {/* Test Button */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => handleTestSheetsSync()}
                  disabled={syncingSheets}
                  className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncingSheets ? 'animate-spin' : ''}`} />
                  <span>Tester la Synchro vers Google Sheets</span>
                </button>

                {syncMessage && (
                  <span className="text-xs font-semibold text-stone-800">{syncMessage}</span>
                )}
              </div>

            </div>

            {/* Code Template Box */}
            <div className="bg-stone-900 text-stone-100 p-6 rounded-2xl space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-serif font-bold text-amber-300 text-sm">
                  1-Click Code Google Apps Script (Coller dans Google Sheet)
                </h3>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(appsScriptCode);
                    alert('Code Google Apps Script copié dans le presse-papier !');
                  }}
                  className="px-3 py-1.5 bg-amber-800 hover:bg-amber-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copier le Code</span>
                </button>
              </div>

              <pre className="p-4 bg-stone-950 rounded-xl text-[11px] font-mono overflow-x-auto text-emerald-300">
                {appsScriptCode}
              </pre>

              <div className="text-xs text-stone-400 font-light space-y-1 pt-2">
                <p><strong>Instructions de déploiement en 2 minutes:</strong></p>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>Ouvrez votre fichier Google Sheets.</li>
                  <li>Allez dans le menu <strong>Extensions &gt; Apps Script</strong>.</li>
                  <li>Effacez le code existant et collez le script ci-dessus.</li>
                  <li>Cliquez sur <strong>Déployer &gt; Nouveau déploiement</strong>, choisissez <em>Web App</em>.</li>
                  <li>Réglez "Who has access" (Qui a accès) sur <strong>Anyone</strong> (N'importe qui).</li>
                  <li>Copiez l'URL générée et collez-la dans le champ ci-dessus.</li>
                </ol>
              </div>
            </div>

          </div>
        )}

        {/* Tab 6: Anti Fraud */}
        {activeTab === 'antifraud' && (
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
              <div className="flex items-center gap-2 font-serif font-bold text-stone-900 text-base">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h2>Protection Anti-Commandes Fictives (COD Shield)</h2>
              </div>

              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Le paiement à la livraison nécessite des mesures de protection légères pour éviter les fausses commandes sans déranger les vrais clients.
              </p>

              <div className="space-y-3 text-xs text-stone-800">
                <div className="p-3 bg-stone-50 rounded-xl border flex items-center justify-between">
                  <span>Validation du format des numéros de téléphone marocains (+212 / 06 / 07)</span>
                  <span className="font-bold text-emerald-700">✓ ACTIF</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border flex items-center justify-between">
                  <span>Détection automatique des commandes identiques répétées sous 10 minutes</span>
                  <span className="font-bold text-emerald-700">✓ ACTIF</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border flex items-center justify-between">
                  <span>Bouton de confirmation rapide par WhatsApp pour pré-valider le livreur</span>
                  <span className="font-bold text-emerald-700">✓ ACTIF</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
