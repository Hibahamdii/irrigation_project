import { Component, OnInit, OnDestroy } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardLayoutComponent } from '../../components/layout/dashboard-layout.component';
import {
  LucideAngularModule, Sun, Cloud, CloudRain, CloudSun, Droplets, Wind, Thermometer,
  Eye, Gauge, Sunrise, Sunset, TrendingUp, TrendingDown, AlertTriangle, Snowflake,
  Flame, CloudLightning, CloudDrizzle, Bot, Leaf, Wheat, RefreshCw, ChevronRight,
  BarChart2, Waves
} from 'lucide-angular';

interface CountryWeather {
  lat: number; lng: number; temp: number; humidity: number; wind: string; windNum: number;
  pressure: number; visibility: string; feelsLike: number; uv: number;
  dewPoint: number; sunrise: string; sunset: string; description: string; icon: string;
  precip: number; cloudCover: number;
}

interface ForecastDay {
  day: string; high: number; low: number; icon: string; rain: number; desc: string;
}

interface AiPrediction {
  title: string; body: string; type: 'info' | 'warning' | 'success' | 'critical';
  icon: string;
}

@Component({
  selector: 'app-meteo',
  standalone: true,
  imports: [NgClass, FormsModule, DashboardLayoutComponent, LucideAngularModule],
  templateUrl: './meteo.component.html',
})
export class MeteoComponent implements OnInit, OnDestroy {
  readonly SunIcon = Sun; readonly CloudIcon = Cloud; readonly CloudRainIcon = CloudRain;
  readonly CloudSunIcon = CloudSun; readonly DropletsIcon = Droplets; readonly WindIcon = Wind;
  readonly ThermometerIcon = Thermometer; readonly EyeIcon = Eye; readonly GaugeIcon = Gauge;
  readonly SunriseIcon = Sunrise; readonly SunsetIcon = Sunset;
  readonly TrendingUpIcon = TrendingUp; readonly TrendingDownIcon = TrendingDown;
  readonly AlertTriangleIcon = AlertTriangle; readonly SnowflakeIcon = Snowflake;
  readonly FlameIcon = Flame; readonly CloudLightningIcon = CloudLightning;
  readonly CloudDrizzleIcon = CloudDrizzle; readonly BotIcon = Bot;
  readonly LeafIcon = Leaf; readonly WheatIcon = Wheat; readonly RefreshIcon = RefreshCw;
  readonly ChevronRightIcon = ChevronRight; readonly BarChart2Icon = BarChart2;
  readonly WavesIcon = Waves;

  selectedCountry = 'Algérie';
  activeTab: 'today' | 'tomorrow' | 'week' = 'today';
  activeChart: 'temp' | 'humidity' | 'rain' = 'temp';
  currentTime = new Date();
  aiLoading = false;
  private timer: any;

  countries = ['Algérie', 'Tunisie', 'Maroc', 'France', 'Egypte', 'Espagne'];
  countryFlags: Record<string, string> = {
    'Algérie': '🇩🇿', 'Tunisie': '🇹🇳', 'Maroc': '🇲🇦',
    'France': '🇫🇷', 'Egypte': '🇪🇬', 'Espagne': '🇪🇸'
  };

  countriesData: Record<string, CountryWeather> = {
    'Algérie': { lat: 36.72, lng: 3.05, temp: 25, humidity: 74, wind: '18 km/h', windNum: 18, pressure: 1019, visibility: '4 km', feelsLike: 27, uv: 7, dewPoint: 18, sunrise: '06:32', sunset: '19:45', description: 'Partiellement nuageux', icon: 'cloud-sun', precip: 12, cloudCover: 45 },
    'Tunisie': { lat: 36.8, lng: 10.18, temp: 28, humidity: 65, wind: '12 km/h', windNum: 12, pressure: 1015, visibility: '6 km', feelsLike: 30, uv: 8, dewPoint: 20, sunrise: '06:15', sunset: '19:30', description: 'Ensoleillé', icon: 'sun', precip: 0, cloudCover: 10 },
    'Maroc':   { lat: 33.97, lng: -6.85, temp: 22, humidity: 70, wind: '15 km/h', windNum: 15, pressure: 1020, visibility: '5 km', feelsLike: 23, uv: 6, dewPoint: 16, sunrise: '06:45', sunset: '19:50', description: 'Nuageux', icon: 'cloud', precip: 5, cloudCover: 70 },
    'France':  { lat: 48.85, lng: 2.35,  temp: 14, humidity: 82, wind: '22 km/h', windNum: 22, pressure: 1013, visibility: '8 km', feelsLike: 11, uv: 3, dewPoint: 10, sunrise: '07:15', sunset: '19:20', description: 'Pluie légère', icon: 'cloud-rain', precip: 45, cloudCover: 85 },
    'Egypte':  { lat: 30.04, lng: 31.24, temp: 33, humidity: 40, wind: '10 km/h', windNum: 10, pressure: 1012, visibility: '7 km', feelsLike: 36, uv: 10, dewPoint: 15, sunrise: '05:50', sunset: '18:30', description: 'Ensoleillé', icon: 'sun', precip: 0, cloudCover: 5 },
    'Espagne': { lat: 40.42, lng: -3.7,  temp: 19, humidity: 55, wind: '14 km/h', windNum: 14, pressure: 1018, visibility: '10 km', feelsLike: 18, uv: 5, dewPoint: 12, sunrise: '07:00', sunset: '20:10', description: 'Clair', icon: 'sun', precip: 0, cloudCover: 15 },
  };

  hourlyTemp24: Record<string, number[]> = {
    'Algérie': [18,17,17,16,16,17,19,21,23,24,25,26,25,24,24,25,25,24,23,22,21,20,19,18],
    'Tunisie': [22,21,21,20,20,21,23,25,27,28,29,30,30,29,28,28,28,27,26,25,24,23,23,22],
    'Maroc':   [16,15,15,14,14,15,17,19,21,22,22,22,21,21,21,21,21,20,19,19,18,17,17,16],
    'France':  [10,9,9,8,8,9,10,12,13,14,14,14,13,13,13,13,12,12,11,11,10,10,10,10],
    'Egypte':  [26,25,24,24,24,25,27,29,31,32,33,34,35,35,34,33,33,32,31,30,29,28,27,26],
    'Espagne': [13,12,12,12,12,13,15,17,18,19,19,19,18,18,18,18,17,17,16,16,15,14,14,13],
  };

  hourlyHumidity24: Record<string, number[]> = {
    'Algérie': [80,82,83,84,85,83,79,76,73,72,72,71,72,73,73,72,72,73,75,77,78,79,80,80],
    'Tunisie': [70,72,73,74,75,73,69,67,65,64,63,62,63,64,65,64,64,65,67,68,70,71,71,70],
    'Maroc':   [76,78,79,80,81,79,75,72,70,70,70,70,71,72,72,71,71,72,73,75,76,77,77,76],
    'France':  [88,89,90,91,91,90,87,85,83,82,82,82,83,84,84,84,84,84,85,86,87,88,88,88],
    'Egypte':  [45,46,47,48,48,46,43,41,40,39,39,38,38,39,40,40,40,41,42,43,44,45,45,45],
    'Espagne': [60,62,63,64,64,62,59,57,55,54,54,55,55,56,56,55,55,56,57,59,60,61,61,60],
  };

  rainfallMonthly: Record<string, number[]> = {
    'Algérie': [65,55,45,35,20,5,2,5,25,45,60,70],
    'Tunisie': [55,48,40,30,18,4,1,3,22,40,52,62],
    'Maroc':   [70,60,50,40,25,8,2,6,28,50,65,75],
    'France':  [55,50,45,50,60,55,40,45,55,60,65,60],
    'Egypte':  [10,8,5,3,1,0,0,0,2,5,8,12],
    'Espagne': [45,40,35,35,40,25,10,15,40,55,60,50],
  };

  weekForecast: Record<string, ForecastDay[]> = {
    'Algérie': [
      { day: 'Lun', high: 28, low: 18, icon: 'sun', rain: 0, desc: 'Ensoleillé' },
      { day: 'Mar', high: 26, low: 17, icon: 'cloud-sun', rain: 10, desc: 'Voilé' },
      { day: 'Mer', high: 24, low: 16, icon: 'cloud', rain: 30, desc: 'Nuageux' },
      { day: 'Jeu', high: 22, low: 15, icon: 'cloud-rain', rain: 70, desc: 'Averses' },
      { day: 'Ven', high: 20, low: 14, icon: 'cloud-rain', rain: 50, desc: 'Pluie' },
      { day: 'Sam', high: 23, low: 15, icon: 'cloud-sun', rain: 15, desc: 'Voilé' },
      { day: 'Dim', high: 25, low: 16, icon: 'sun', rain: 5, desc: 'Dégagé' },
    ],
    'Tunisie': [
      { day: 'Lun', high: 30, low: 20, icon: 'sun', rain: 0, desc: 'Ensoleillé' },
      { day: 'Mar', high: 29, low: 19, icon: 'sun', rain: 0, desc: 'Clair' },
      { day: 'Mer', high: 27, low: 18, icon: 'cloud-sun', rain: 10, desc: 'Voilé' },
      { day: 'Jeu', high: 25, low: 17, icon: 'cloud', rain: 25, desc: 'Nuageux' },
      { day: 'Ven', high: 23, low: 16, icon: 'cloud-rain', rain: 40, desc: 'Averses' },
      { day: 'Sam', high: 26, low: 17, icon: 'cloud-sun', rain: 10, desc: 'Voilé' },
      { day: 'Dim', high: 28, low: 18, icon: 'sun', rain: 0, desc: 'Clair' },
    ],
    'Maroc': [
      { day: 'Lun', high: 24, low: 14, icon: 'cloud', rain: 20, desc: 'Nuageux' },
      { day: 'Mar', high: 22, low: 13, icon: 'cloud-rain', rain: 45, desc: 'Pluie' },
      { day: 'Mer', high: 20, low: 12, icon: 'cloud-rain', rain: 60, desc: 'Averses' },
      { day: 'Jeu', high: 22, low: 13, icon: 'cloud', rain: 30, desc: 'Nuageux' },
      { day: 'Ven', high: 24, low: 14, icon: 'cloud-sun', rain: 10, desc: 'Voilé' },
      { day: 'Sam', high: 23, low: 14, icon: 'cloud-sun', rain: 15, desc: 'Voilé' },
      { day: 'Dim', high: 22, low: 13, icon: 'sun', rain: 5, desc: 'Dégagé' },
    ],
    'France': [
      { day: 'Lun', high: 14, low: 8, icon: 'cloud-rain', rain: 60, desc: 'Pluie' },
      { day: 'Mar', high: 12, low: 7, icon: 'cloud-rain', rain: 70, desc: 'Averses' },
      { day: 'Mer', high: 13, low: 8, icon: 'cloud', rain: 40, desc: 'Nuageux' },
      { day: 'Jeu', high: 15, low: 9, icon: 'cloud-sun', rain: 20, desc: 'Voilé' },
      { day: 'Ven', high: 16, low: 10, icon: 'sun', rain: 5, desc: 'Dégagé' },
      { day: 'Sam', high: 15, low: 9, icon: 'cloud-sun', rain: 15, desc: 'Voilé' },
      { day: 'Dim', high: 14, low: 8, icon: 'cloud', rain: 30, desc: 'Nuageux' },
    ],
    'Egypte': [
      { day: 'Lun', high: 35, low: 22, icon: 'sun', rain: 0, desc: 'Ensoleillé' },
      { day: 'Mar', high: 36, low: 23, icon: 'sun', rain: 0, desc: 'Clair' },
      { day: 'Mer', high: 37, low: 24, icon: 'sun', rain: 0, desc: 'Très chaud' },
      { day: 'Jeu', high: 35, low: 23, icon: 'sun', rain: 0, desc: 'Ensoleillé' },
      { day: 'Ven', high: 33, low: 22, icon: 'cloud-sun', rain: 0, desc: 'Voilé' },
      { day: 'Sam', high: 34, low: 22, icon: 'sun', rain: 0, desc: 'Clair' },
      { day: 'Dim', high: 35, low: 23, icon: 'sun', rain: 0, desc: 'Ensoleillé' },
    ],
    'Espagne': [
      { day: 'Lun', high: 20, low: 11, icon: 'sun', rain: 0, desc: 'Clair' },
      { day: 'Mar', high: 19, low: 10, icon: 'cloud-sun', rain: 10, desc: 'Voilé' },
      { day: 'Mer', high: 18, low: 10, icon: 'cloud', rain: 20, desc: 'Nuageux' },
      { day: 'Jeu', high: 17, low: 9, icon: 'cloud-rain', rain: 35, desc: 'Averses' },
      { day: 'Ven', high: 19, low: 10, icon: 'cloud-sun', rain: 10, desc: 'Voilé' },
      { day: 'Sam', high: 21, low: 12, icon: 'sun', rain: 0, desc: 'Dégagé' },
      { day: 'Dim', high: 22, low: 12, icon: 'sun', rain: 0, desc: 'Ensoleillé' },
    ],
  };

  get info(): CountryWeather { return this.countriesData[this.selectedCountry]; }
  get flag(): string { return this.countryFlags[this.selectedCountry]; }
  get dayName(): string { return this.currentTime.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); }
  get maxRain(): number { return Math.max(...(this.rainfallMonthly[this.selectedCountry] || [70])); }
  get forecast(): ForecastDay[] { return this.weekForecast[this.selectedCountry] || this.weekForecast['Algérie']; }
  get hours24(): number[] { return Array.from({ length: 24 }, (_, i) => i); }
  get tempData(): number[] { return this.hourlyTemp24[this.selectedCountry] || this.hourlyTemp24['Algérie']; }
  get humidityData(): number[] { return this.hourlyHumidity24[this.selectedCountry] || this.hourlyHumidity24['Algérie']; }
  get rainData(): number[] { return this.rainfallMonthly[this.selectedCountry] || this.rainfallMonthly['Algérie']; }
  get monthLabels(): string[] { return ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc']; }

  get aiPredictions(): AiPrediction[] {
    const d = this.info;
    const preds: AiPrediction[] = [];
    if (d.temp > 32) preds.push({ title: 'Chaleur excessive', body: `Températures critiques (${d.temp}°C). Irriguez tôt le matin (5h–7h) pour réduire l'évaporation de 60%. Protégez les cultures sensibles avec des filets d'ombrage.`, type: 'critical', icon: 'flame' });
    else if (d.temp > 26) preds.push({ title: 'Température élevée', body: `Chaleur modérée (${d.temp}°C). Surveillance recommandée. Adaptez le calendrier d'irrigation à des créneaux frais.`, type: 'warning', icon: 'sun' });
    else preds.push({ title: 'Températures favorables', body: `Conditions thermiques idéales (${d.temp}°C) pour la croissance végétale. Profitez de cette période pour les semis.`, type: 'success', icon: 'leaf' });

    if (d.humidity > 75) preds.push({ title: 'Humidité excessive', body: `Humidité à ${d.humidity}%. Risque élevé de maladies fongiques (mildiou, botrytis). Réduisez l'irrigation, favorisez la ventilation.`, type: 'warning', icon: 'droplets' });
    else if (d.humidity < 40) preds.push({ title: 'Sécheresse de l\'air', body: `Faible humidité (${d.humidity}%). Transpiration accrue des cultures. Augmentez les apports en eau et couvrez le sol pour limiter l'évaporation.`, type: 'critical', icon: 'alert' });
    else preds.push({ title: 'Humidité optimale', body: `Niveau d'humidité (${d.humidity}%) dans la plage idéale pour la majorité des cultures. Maintenez le programme d'irrigation actuel.`, type: 'info', icon: 'droplets' });

    if (d.uv >= 8) preds.push({ title: 'Indice UV dangereux', body: `UV à ${d.uv}. Évitez l'exposition des cultures fragiles. Recommandez des écrans UV pour les serres. Équipez vos équipes agricoles.`, type: 'critical', icon: 'sun' });
    else if (d.uv >= 5) preds.push({ title: 'UV modéré à élevé', body: `Indice UV ${d.uv}. Idéal pour la photosynthèse. Surveillance recommandée pour les plantes à feuilles larges.`, type: 'warning', icon: 'sun' });

    return preds;
  }

  getSvgPath(data: number[], w = 340, h = 90): string {
    const mn = Math.min(...data) - 2, mx = Math.max(...data) + 2;
    return data.map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - mn) / (mx - mn)) * h;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
  }

  getSvgArea(data: number[], w = 340, h = 90): string {
    const mn = Math.min(...data) - 2, mx = Math.max(...data) + 2;
    const pts = data.map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - mn) / (mx - mn)) * h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return `M${pts[0]} L${pts.slice(1).join(' L')} L${w},${h} L0,${h} Z`;
  }

  getBarH(val: number, data: number[]): string {
    return `${(val / Math.max(...data)) * 80}px`;
  }

  getUvLabel(uv: number): string {
    if (uv <= 2) return 'Faible'; if (uv <= 5) return 'Modéré';
    if (uv <= 7) return 'Élevé'; if (uv <= 10) return 'Très élevé';
    return 'Extrême';
  }
  getUvBarWidth(uv: number): string { return `${Math.min((uv / 11) * 100, 100)}%`; }
  getUvColor(uv: number): string {
    if (uv <= 2) return 'text-emerald-600'; if (uv <= 5) return 'text-amber-500';
    if (uv <= 7) return 'text-orange-500'; return 'text-red-600';
  }

  getAlertClass(sev: string): string {
    const m: Record<string, string> = {
      critical: 'border-red-200 bg-red-50', high: 'border-orange-200 bg-orange-50',
      medium: 'border-amber-200 bg-amber-50', low: 'border-sky-200 bg-sky-50'
    };
    return m[sev] || m['low'];
  }
  getAlertBadge(sev: string): string {
    const m: Record<string, string> = {
      critical: 'bg-red-100 text-red-700', high: 'bg-orange-100 text-orange-700',
      medium: 'bg-amber-100 text-amber-700', low: 'bg-sky-100 text-sky-700'
    };
    return m[sev] || m['low'];
  }
  getPredClass(type: string): string {
    const m: Record<string, string> = {
      critical: 'border-red-200 bg-red-50', warning: 'border-amber-200 bg-amber-50',
      success: 'border-emerald-200 bg-emerald-50', info: 'border-sky-200 bg-sky-50'
    };
    return m[type] || m['info'];
  }
  getPredIcon(type: string): string {
    const m: Record<string, string> = {
      critical: 'text-red-500', warning: 'text-amber-500',
      success: 'text-emerald-600', info: 'text-sky-500'
    };
    return m[type] || 'text-sky-500';
  }

  simulateAiRefresh(): void {
    this.aiLoading = true;
    setTimeout(() => { this.aiLoading = false; }, 1500);
  }

  getAlertTypeLabel(type: string): string {
    const m: Record<string, string> = { frost: 'Gel', drought: 'Sécheresse', flood: 'Inondation', storm: 'Orage', heatwave: 'Chaleur' };
    return m[type] || type;
  }

  ngOnInit(): void { this.timer = setInterval(() => { this.currentTime = new Date(); }, 60000); }
  ngOnDestroy(): void { clearInterval(this.timer); }
}
