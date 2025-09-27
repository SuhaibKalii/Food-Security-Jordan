import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { SplashScreen } from '@/components/SplashScreen';
import { useLanguage } from '@/hooks/useLanguage';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import foodSecurityData from '@/data/foodSecurityData.json';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const navigateToPage = (path: string) => {
    setLocation(path);
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  const statistics = foodSecurityData.statistics.overview;

  return (
    <main className="container mx-auto px-4 py-8 fade-in">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <div 
          className="hero-bg rounded-xl p-12 mb-8 relative overflow-hidden"
          style={{
            background: 'linear-gradient(rgba(58, 125, 68, 0.8), rgba(58, 125, 68, 0.8)), url("https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {t('Food Security Jordan')}
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            {t('Exploring sustainable agriculture')}
          </p>
        </div>
      </section>

      {/* Key Statistics Overview */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold mb-6 text-center">{t('Key Statistics')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-primary mb-2">{statistics.agricultureGDP}%</div>
              <p className="text-muted-foreground">{t('Agriculture GDP Contribution')}</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-primary mb-2">{statistics.waterUsedInAgriculture}%</div>
              <p className="text-muted-foreground">{t('Water Used in Agriculture')}</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-primary mb-2">{statistics.perCapitaWaterShare}m³</div>
              <p className="text-muted-foreground">{t('Per Capita Water Share')}</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-primary mb-2">{(statistics.agriculturalWorkers / 1000000).toFixed(1)}M</div>
              <p className="text-muted-foreground">{t('Agricultural Workers')}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Navigation Sections */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Card 
          className="section-card cursor-pointer" 
          onClick={() => navigateToPage('/statistics')}
          data-testid="card-statistics"
        >
          <CardContent className="p-6">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-3">{t('Agriculture Statistics')}</h3>
            <p className="text-muted-foreground mb-4">
              {language === 'en' 
                ? 'Comprehensive data on agricultural production, crop yields, and farming types across Jordan.'
                : 'بيانات شاملة عن الإنتاج الزراعي وغلة المحاصيل وأنواع الزراعة في جميع أنحاء الأردن.'
              }
            </p>
            <span className="text-primary hover:text-primary/80 font-medium">
              {t('View Statistics →')}
            </span>
          </CardContent>
        </Card>

        <Card 
          className="section-card cursor-pointer" 
          onClick={() => navigateToPage('/irrigation')}
          data-testid="card-irrigation"
        >
          <CardContent className="p-6">
            <div className="text-4xl mb-4">💧</div>
            <h3 className="text-xl font-semibold mb-3">{t('Irrigation Systems')}</h3>
            <p className="text-muted-foreground mb-4">
              {language === 'en'
                ? 'Modern irrigation techniques including drip systems, sprinklers, and water recycling methods.'
                : 'تقنيات الري الحديثة بما في ذلك أنظمة التنقيط والرشاشات وطرق إعادة تدوير المياه.'
              }
            </p>
            <span className="text-primary hover:text-primary/80 font-medium">
              {t('Learn More →')}
            </span>
          </CardContent>
        </Card>

        <Card 
          className="section-card cursor-pointer" 
          onClick={() => navigateToPage('/crops')}
          data-testid="card-crops"
        >
          <CardContent className="p-6">
            <div className="text-4xl mb-4">🌾</div>
            <h3 className="text-xl font-semibold mb-3">{t('Crops & Cultivation')}</h3>
            <p className="text-muted-foreground mb-4">
              {language === 'en'
                ? 'Main crops including wheat, barley, olives, and vegetables cultivated across different regions.'
                : 'المحاصيل الرئيسية بما في ذلك القمح والشعير والزيتون والخضروات المزروعة في مناطق مختلفة.'
              }
            </p>
            <span className="text-primary hover:text-primary/80 font-medium">
              {t('Explore Crops →')}
            </span>
          </CardContent>
        </Card>

        <Card 
          className="section-card cursor-pointer" 
          onClick={() => navigateToPage('/plants')}
          data-testid="card-plants"
        >
          <CardContent className="p-6">
            <div className="text-4xl mb-4">🌸</div>
            <h3 className="text-xl font-semibold mb-3">{t('Plants & Biodiversity')}</h3>
            <p className="text-muted-foreground mb-4">
              {language === 'en'
                ? 'Native and rare plant species including the Black Iris and wild varieties important for ecosystem balance.'
                : 'الأنواع النباتية المحلية والنادرة بما في ذلك السوسن الأسود والأصناف البرية المهمة لتوازن النظام البيئي.'
              }
            </p>
            <span className="text-primary hover:text-primary/80 font-medium">
              {t('Discover Plants →')}
            </span>
          </CardContent>
        </Card>

        <Card 
          className="section-card cursor-pointer" 
          onClick={() => navigateToPage('/vertical-farming')}
          data-testid="card-vertical-farming"
        >
          <CardContent className="p-6">
            <div className="text-4xl mb-4">🏗️</div>
            <h3 className="text-xl font-semibold mb-3">{t('Vertical Farming')}</h3>
            <p className="text-muted-foreground mb-4">
              {language === 'en'
                ? 'Innovative growing techniques including hydroponics, aeroponics, and space-efficient farming solutions.'
                : 'تقنيات الزراعة المبتكرة بما في ذلك الزراعة المائية والهوائية والحلول الزراعية الموفرة للمساحة.'
              }
            </p>
            <span className="text-primary hover:text-primary/80 font-medium">
              {t('Innovation Hub →')}
            </span>
          </CardContent>
        </Card>

        <Card 
          className="section-card cursor-pointer" 
          onClick={() => navigateToPage('/diseases')}
          data-testid="card-diseases"
        >
          <CardContent className="p-6">
            <div className="text-4xl mb-4">🦠</div>
            <h3 className="text-xl font-semibold mb-3">{t('Plant Diseases')}</h3>
            <p className="text-muted-foreground mb-4">
              {language === 'en'
                ? 'Common plant diseases, pest management strategies, and integrated approaches to crop protection.'
                : 'أمراض النباتات الشائعة واستراتيجيات إدارة الآفات والمناهج المتكاملة لحماية المحاصيل.'
              }
            </p>
            <span className="text-primary hover:text-primary/80 font-medium">
              {t('Health Guide →')}
            </span>
          </CardContent>
        </Card>
      </section>

      {/* Call to Action */}
      <section className="text-center">
        <Card>
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-4">{t('Get Involved')}</h3>
            <p className="text-muted-foreground mb-6">
              {language === 'en'
                ? 'Share your insights and suggestions about food security initiatives in Jordan.'
                : 'شارك رؤيتك واقتراحاتك حول مبادرات الأمن الغذائي في الأردن.'
              }
            </p>
            <Button 
              onClick={() => navigateToPage('/contact')}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-submit-feedback"
            >
              {t('Submit Feedback')}
            </Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
