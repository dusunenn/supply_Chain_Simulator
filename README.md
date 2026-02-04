# Supply Chain Simulator

Envanter ve Tedarik Zinciri Simülatörü - Hammaddeden son kullanıcıya kadar ürün yolculuğunu graph yapısında takip eden full-stack uygulama.

## Teknoloji Stack

- **Backend**: Node.js + Express + TypeScript
- **Frontend**: Next.js 14 + TailwindCSS + TypeScript
- **Veritabanı**: PostgreSQL (Recursive CTE)
- **Drag-Drop**: React Flow
- **ORM**: Prisma

## Kurulum

### Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Özellikler

- Drag-drop akış editörü ile tedarik zinciri tasarımı
- Supplier, Warehouse, Factory, Customer düğüm tipleri
- Ürün ağacı (BOM) yönetimi - Recursive CTE ile
- Envanter takibi
- Sevkiyat yönetimi
- Supply chain analytics

## API Endpoints

### Nodes
- `GET /api/nodes` - Tüm düğümleri listele
- `POST /api/nodes` - Yeni düğüm oluştur
- `PUT /api/nodes/:id` - Düğüm güncelle
- `DELETE /api/nodes/:id` - Düğüm sil

### Edges
- `GET /api/edges` - Tüm bağlantıları listele
- `POST /api/edges` - Yeni bağlantı oluştur
- `DELETE /api/edges/:id` - Bağlantı sil

### Products
- `GET /api/products` - Tüm ürünleri listele
- `POST /api/products` - Yeni ürün oluştur
- `GET /api/products/:id/tree` - Ürün ağacını getir (recursive)

### Inventory
- `GET /api/inventory` - Stok durumu
- `POST /api/inventory/transfer` - Stok transferi

### Shipments
- `GET /api/shipments` - Sevkiyatları listele
- `POST /api/shipments` - Yeni sevkiyat oluştur
- `PATCH /api/shipments/:id/status` - Sevkiyat durumu güncelle
