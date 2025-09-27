import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function Irrigation() {
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();

  const irrigationSystems = [
    {
      title: { en: 'Surface Irrigation', ar: 'الري السطحي' },
      description: { 
        en: 'Traditional flood irrigation methods used in valley regions for large-scale crop production.',
        ar: 'طرق الري التقليدي بالفيضان المستخدمة في مناطق الوادي لإنتاج المحاصيل على نطاق واسع.'
      },
      efficiency: 65,
      cost: { en: 'Low', ar: 'منخفضة' },
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      title: { en: 'Drip Irrigation', ar: 'الري بالتنقيط' },
      description: { 
        en: 'Water-efficient precision irrigation delivering water directly to plant roots, reducing waste.',
        ar: 'الري الدقيق الموفر للمياه الذي يوصل الماء مباشرة إلى جذور النباتات، مما يقلل من الهدر.'
      },
      efficiency: 90,
      cost: { en: 'Medium', ar: 'متوسطة' },
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    },
    {
      title: { en: 'Sprinkler Systems', ar: 'أنظمة الرش' },
      description: { 
        en: 'Overhead irrigation systems suitable for various crop types and terrain conditions.',
        ar: 'أنظمة الري العلوي المناسبة لأنواع مختلفة من المحاصيل وظروف التضاريس.'
      },
      efficiency: 75,
      cost: { en: 'High', ar: 'مرتفعة' },
      image: 'https://images.unsplash.com/photo-1473654729523-203e25dfda10?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250'
    }
  ];

  const wastewater = [
    { en: '130 million m³ annually', ar: '130 مليون متر مكعب سنوياً' },
    { en: 'Safe for crop irrigation', ar: 'آمنة لري المحاصيل' }
  ];

  const rainwater = [
    { en: '15-20 million m³ potential', ar: 'إمكانية 15-20 مليون متر مكعب' },
    { en: 'Community-based systems', ar: 'أنظمة مجتمعية' }
  ];

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">{t('Irrigation Systems')}</h2>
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

      {/* Irrigation Systems Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {irrigationSystems.map((system, index) => (
          <Card key={index} data-testid={`card-irrigation-system-${index}`}>
            <CardContent className="p-6">
              <img 
                src={system.image} 
                alt={system.title[language]}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-3">{system.title[language]}</h3>
              <p className="text-muted-foreground mb-4">{system.description[language]}</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>{language === 'en' ? 'Efficiency:' : 'الكفاءة:'}</span>
                  <span className={`${
                    system.efficiency >= 85 ? 'text-green-600' : 
                    system.efficiency >= 70 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {system.efficiency}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'en' ? 'Cost:' : 'التكلفة:'}</span>
                  <span className={`${
                    system.cost.en === 'Low' ? 'text-green-600' : 
                    system.cost.en === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {system.cost[language]}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Water Recycling Section */}
      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Water Recycling & Conservation' : 'إعادة تدوير المياه والحفاظ عليها'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-medium mb-3">
                {language === 'en' ? 'Treated Wastewater' : 'مياه الصرف المعالجة'}
              </h4>
              <p className="text-muted-foreground mb-4">
                {language === 'en' 
                  ? 'Advanced treatment systems converting wastewater into safe irrigation water for agricultural use.'
                  : 'أنظمة المعالجة المتقدمة التي تحول مياه الصرف إلى مياه ري آمنة للاستخدام الزراعي.'
                }
              </p>
              <ul className="space-y-2 text-sm">
                {wastewater.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2 rtl:ml-2" />
                    <span>{item[language]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-medium mb-3">
                {language === 'en' ? 'Rainwater Harvesting' : 'حصاد مياه الأمطار'}
              </h4>
              <p className="text-muted-foreground mb-4">
                {language === 'en'
                  ? 'Collection and storage systems capturing precious rainwater for agricultural and domestic use.'
                  : 'أنظمة الجمع والتخزين التي تلتقط مياه الأمطار الثمينة للاستخدام الزراعي والمنزلي.'
                }
              </p>
              <ul className="space-y-2 text-sm">
                {rainwater.map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2 rtl:ml-2" />
                    <span>{item[language]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
