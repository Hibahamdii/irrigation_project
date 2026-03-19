# Smart Farm Angular Dashboard

A modern, responsive dashboard for smart farm management built with Angular 17, Tailwind CSS, and Lucide icons.

## Features

- **Dashboard Overview**: Real-time monitoring of farm parcels, humidity, temperature, and alerts
- **Parcel Management**: View and manage farm parcels with detailed information
- **Irrigation Control**: Monitor and control irrigation systems
- **Weather Integration**: Current weather conditions and forecasts
- **Map View**: Interactive map showing parcel locations
- **Alerts System**: AI-powered chat for alerts and notifications
- **Responsive Design**: Mobile-first design with glassmorphism UI

## Technologies Used

- **Angular 17**: Modern web framework
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Angular**: Beautiful icon library
- **Leaflet**: Interactive maps
- **TypeScript**: Type-safe JavaScript

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/smart-farm-angular.git
   cd smart-farm-angular
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:4200`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── dashboard/          # Dashboard-specific components
│   │   ├── layout/             # Layout components (nav, etc.)
│   │   └── parcelles/          # Parcel-related components
│   └── pages/                  # Page components
├── assets/                     # Static assets
└── styles.css                  # Global styles
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.