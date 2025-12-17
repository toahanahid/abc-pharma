# ABC Pharma Production Management Dashboard

A modern, full-stack production management system built with Laravel (backend) and React (frontend) for pharmaceutical production tracking and reporting.

## Features

- 📊 **Interactive Dashboard** - Real-time production statistics and visualizations
- 🏭 **Production Tracking** - Monitor production batches with status management
- 🧪 **Material Inventory** - Track materials with low stock alerts
- 📈 **Charts & Analytics** - Production status distribution and material consumption charts (Chart.js)
- 📋 **Reports** - Generate daily and weekly production reports
- 🎨 **Premium UI** - Modern, responsive design with collapsible sidebar
- ⚡ **Fast & Efficient** - Built with Vite for optimal performance

## Tech Stack

### Backend
- **Framework**: Laravel 11.x
- **Database**: MySQL (via WAMP)
- **API**: RESTful API with CORS support

### Frontend
- **Framework**: React 18.x
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **Charts**: Chart.js + react-chartjs-2
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios

## Project Structure

```
abc-pharma/
├── backend/                 # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   └── Models/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   └── routes/
│       └── api.php
│
└── frontend/               # React SPA
    ├── src/
    │   ├── components/
    │   │   └── layout/
    │   ├── pages/
    │   │   ├── Dashboard/
    │   │   ├── Productions/
    │   │   ├── Materials/
    │   │   └── Reports/
    │   └── services/
    │       └── api.js
    └── public/
```

## Installation & Setup

### Prerequisites
- WAMP Server (PHP 8.2+, MySQL)
- Node.js 18+ and npm
- Composer

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   composer install
   ```

3. **Configure environment**
   - The `.env` file should already be configured
   - Ensure MySQL is running via WAMP
   - Database `abc_pharma` will be created automatically

4. **Run migrations and seed database**
   ```bash
   php artisan migrate:fresh --seed
   ```

5. **Start Laravel development server**
   ```bash
   php artisan serve
   ```
   Backend will run at: `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies** (if not already installed)
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend will run at: `http://localhost:5173`

## Usage

1. **Start WAMP Server** - Ensure MySQL is running

2. **Start Backend Server**
   ```bash
   cd backend
   php artisan serve
   ```

3. **Start Frontend Server** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```

4. **Access the Application**
   - Open browser and navigate to: `http://localhost:5173`
   - The dashboard will load with sample data

## API Endpoints

### Dashboard
- `GET /api/dashboard/stats` - Overall statistics
- `GET /api/dashboard/production-status` - Production status breakdown
- `GET /api/dashboard/material-consumption` - Material consumption data

### Productions
- `GET /api/productions` - List productions (with filters)
- `GET /api/productions/{id}` - Get production details
- `POST /api/productions` - Create production
- `PUT /api/productions/{id}` - Update production
- `DELETE /api/productions/{id}` - Delete production

### Materials
- `GET /api/materials` - List all materials
- `GET /api/materials/low-stock` - Get low stock materials

### Reports
- `GET /api/reports/daily?date=YYYY-MM-DD` - Daily report
- `GET /api/reports/weekly?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD` - Weekly report
- `GET /api/reports/consumption?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD` - Consumption report

## Database Schema

### Materials Table
- Material inventory with stock tracking
- Fields: name, code, unit, stock_quantity, min_stock_level

### Productions Table
- Production batches tracking
- Fields: batch_number, product_name, quantity, status, started_at, completed_at
- Status: pending, in_progress, completed, cancelled

### Material Consumption Table
- Tracks material usage per production
- Foreign keys to productions and materials

## Features Breakdown

### Dashboard
- 4 stat cards showing key metrics
- Doughnut chart for production status distribution
- Horizontal bar chart for top material consumption
- System status indicators

### Productions Page
- Tabular view of all production batches
- Status badges with color coding
- Date formatting
- Pagination support

### Materials Page
- Complete inventory listing
- Low stock highlighting (red background)
- Stock level indicators
- Alert icons for low stock items

### Reports Page
- Tab navigation (Daily/Weekly)
- Date picker for report generation
- Summary statistics cards
- Line chart for weekly trends
- Real-time data fetching

## Styling Features

- ✨ Gradient backgrounds
- 🎨 Custom color palette (primary & pharma themes)
- 🔄 Smooth animations and transitions
- 📱 Fully responsive design
- 🎯 Hover effects and micro-interactions
- 🔳 Glassmorphism effects
- 🎭 Custom scrollbar styling

## Sample Data

The database seeder creates:
- 15 pharmaceutical materials (active ingredients, excipients)
- 40 production batches (last 30 days)
- Material consumption records for each batch
- Realistic stock levels and quantities

## Development

### Backend
- Models use Eloquent ORM with relationships
- API controllers follow RESTful conventions
- CORS configured for local development
- Validation on API requests

### Frontend
- Component-based architecture
- Custom hooks for data fetching
- Reusable UI components
- Centralized API service
- Error handling and loading states

## Browser Support

- Chrome (recommended)
- Firefox
- Edge
- Safari

## License

This project is created for ABC Pharma production management.

## Credits

Built with ❤️ using Laravel and React
