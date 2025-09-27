import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import { useEffect, useRef } from 'react';
import foodSecurityData from '@/data/foodSecurityData.json';

// Chart.js types and imports
declare global {
  interface Window {
    Chart: any;
  }
}

export default function Statistics() {
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();
  const agricultureChartRef = useRef<HTMLCanvasElement>(null);
  const waterChartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Load Chart.js dynamically
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
    script.onload = () => {
      setupCharts();
    };
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const setupCharts = () => {
    if (!window.Chart) return;

    // Agriculture Types Chart
    if (agricultureChartRef.current) {
      new window.Chart(agricultureChartRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Rainfed Agriculture', 'Irrigated Agriculture', 'Greenhouse', 'Vertical Farming'],
          datasets: [{
            data: [
              foodSecurityData.statistics.agricultureTypes.rainfed,
              foodSecurityData.statistics.agricultureTypes.irrigated,
              foodSecurityData.statistics.agricultureTypes.greenhouse,
              foodSecurityData.statistics.agricultureTypes.vertical
            ],
            backgroundColor: [
              'hsl(132, 25%, 35%)',
              'hsl(132, 15%, 55%)',
              'hsl(44, 25%, 65%)',
              'hsl(132, 35%, 75%)'
            ]
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom' as const
            }
          }
        }
      });
    }

    // Water Usage Chart
    if (waterChartRef.current) {
      new window.Chart(waterChartRef.current, {
        type: 'bar',
        data: {
          labels: ['Agriculture', 'Municipal', 'Industry', 'Tourism'],
          datasets: [{
            label: 'Water Usage (%)',
            data: [
              foodSecurityData.statistics.waterUsage.agriculture,
              foodSecurityData.statistics.waterUsage.municipal,
              foodSecurityData.statistics.waterUsage.industry,
              foodSecurityData.statistics.waterUsage.tourism
            ],
            backgroundColor: 'hsl(132, 25%, 35%)'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 60
            }
          }
        }
      });
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">{t('Agriculture Statistics')}</h2>
        <Button 
          variant="secondary" 
          onClick={() => setLocation('/')}
          className="flex items-center space-x-2 rtl:space-x-reverse"
          data-testid="button-back-home"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('Back to Home')}</span>
        </Button>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>
              {language === 'en' ? 'Agriculture Types Distribution' : 'توزيع أنواع الزراعة'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="chart-container">
              <canvas ref={agricultureChartRef} data-testid="chart-agriculture-types"></canvas>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              {language === 'en' ? 'Water Usage by Sector' : 'استخدام المياه حسب القطاع'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="chart-container">
              <canvas ref={waterChartRef} data-testid="chart-water-usage"></canvas>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Regional Data Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Regional Production Data' : 'بيانات الإنتاج الإقليمي'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left" data-testid="table-regional-data">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4">
                    {language === 'en' ? 'Region' : 'المنطقة'}
                  </th>
                  <th className="py-3 px-4">
                    {language === 'en' ? 'Main Crop' : 'المحصول الرئيسي'}
                  </th>
                  <th className="py-3 px-4">
                    {language === 'en' ? 'Area (hectares)' : 'المساحة (هكتار)'}
                  </th>
                  <th className="py-3 px-4">
                    {language === 'en' ? 'Yield (tons)' : 'الإنتاج (طن)'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {foodSecurityData.statistics.regionalData.map((region, index) => (
                  <tr key={index} className="border-b border-border/50">
                    <td className="py-3 px-4">{region.region[language]}</td>
                    <td className="py-3 px-4">{region.mainCrop[language]}</td>
                    <td className="py-3 px-4">{region.area}</td>
                    <td className="py-3 px-4">{region.yield}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
