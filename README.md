# Expense Tracker PWA

A modern Progressive Web App (PWA) built with Vue.js for tracking income and expenses. This application helps users record, categorize, analyze, and manage their financial data to improve financial awareness and budgeting.

## Features

### Core Functionality
- ✅ **Add, Edit, Delete Transactions**: Full CRUD operations for both income and expense records
- ✅ **Transaction Details**: Each transaction includes amount, category, date, description, and payment method
- ✅ **Automatic Balance Calculation**: Real-time calculation of balance (total income - total expenses)
- ✅ **Recurring Transactions**: Support for recurring expenses and income with configurable patterns
- ✅ **Currency Selection**: Multi-currency support with exchange rate conversion
- ✅ **Category Management**: Customizable categories for both income and expenses
- ✅ **Data Persistence**: Local storage for offline data management
- ✅ **PWA Features**: Installable app with offline capabilities

### User Interface
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean, intuitive interface built with Tailwind CSS
- 🔄 **Real-time Updates**: Instant balance and transaction updates
- 📊 **Dashboard**: Overview of financial status with quick stats
- 🔍 **Filtering & Search**: Advanced filtering options for transactions

### PWA Capabilities
- 📲 **Installable**: Can be installed on any device
- 🔄 **Auto-updates**: Automatic updates when new versions are available
- 💾 **Offline Support**: Works without internet connection
- 🚀 **Fast Loading**: Optimized for performance

## Technology Stack

- **Frontend**: Vue.js 3 with TypeScript
- **State Management**: Pinia
- **Routing**: Vue Router
- **Styling**: Tailwind CSS
- **PWA**: Vite PWA Plugin with Workbox
- **Date Handling**: date-fns
- **Build Tool**: Vite

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd expenses
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## Usage

### Adding Transactions
1. Navigate to "Add Transaction" from the main menu
2. Select transaction type (Income or Expense)
3. Enter amount, category, date, and optional description
4. Choose payment method if applicable
5. Enable recurring option for regular transactions

### Managing Categories
1. Go to "Categories" to view all categories
2. Add new categories with custom colors and icons
3. Delete unused categories (transactions will be preserved)

### Viewing Data
1. **Dashboard**: Overview of balance, recent transactions, and quick stats
2. **Transactions**: Full list with filtering and search capabilities
3. **Settings**: Currency selection, data export/import, and app information

### PWA Installation
1. Open the app in a supported browser (Chrome, Edge, Safari, Firefox)
2. Look for the "Install" button in the address bar or browser menu
3. Click "Install" to add the app to your device
4. The app will work offline and can be launched like a native app

## Data Management

### Export Data
- Go to Settings → Data Management
- Click "Export" to download your data as a JSON file
- Includes all transactions, categories, and settings

### Import Data
- Use the "Import" button in Settings
- Select a previously exported JSON file
- All data will be restored

### Clear All Data
- Use the "Clear All" button in Settings
- ⚠️ **Warning**: This permanently deletes all data

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please create an issue in the repository.

