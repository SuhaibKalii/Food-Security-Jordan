import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Eye, Shield, Leaf, FlaskConical } from 'lucide-react';
import foodSecurityData from '@/data/foodSecurityData.json';

export default function Diseases() {
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();

  const diseaseCategories = [
    {
      icon: '🦠',
      title: { en: 'Fungal Diseases', ar: 'الأمراض الفطرية' },
      percentage: 65,
      description: { en: 'of crop losses', ar: 'من خسائر المحاصيل' }
    },
    {
      icon: '🦟',
      title: { en: 'Pest Damage', ar: 'أضرار الآفات' },
      percentage: 25,
      description: { en: 'of crop losses', ar: 'من خسائر المحاصيل' }
    },
    {
      icon: '🦠',
      title: { en: 'Viral Diseases', ar: 'الأمراض الفيروسية' },
      percentage: 10,
      description: { en: 'of crop losses', ar: 'من خسائر المحاصيل' }
    }
  ];

  const diseases = foodSecurityData.diseases;

  const ipmStrategies = [
    {
      icon: Eye,
      title: { en: 'Monitoring', ar: 'المراقبة' },
      description: { 
        en: 'Regular field inspections and pest identification',
        ar: 'عمليات تفتيش منتظمة للحقول وتحديد الآفات'
      }
    },
    {
      icon: Shield,
      title: { en: 'Prevention', ar: 'الوقاية' },
      description: { 
        en: 'Cultural practices and resistant crop varieties',
        ar: 'الممارسات الثقافية وأصناف المحاصيل المقاومة'
      }
    },
    {
      icon: Leaf,
      title: { en: 'Biological Control', ar: 'المكافحة البيولوجية' },
      description: { 
        en: 'Natural predators and beneficial insects',
        ar: 'المفترسات الطبيعية والحشرات المفيدة'
      }
    },
    {
      icon: FlaskConical,
      title: { en: 'Chemical Control', ar: 'المكافحة الكيميائية' },
      description: { 
        en: 'Targeted pesticide application as last resort',
        ar: 'تطبيق مبيدات الآفات المستهدفة كحل أخير'
      }
    }
  ];

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">{t('Plant Diseases')}</h2>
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

      {/* Disease Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {diseaseCategories.map((category, index) => (
          <Card key={index} className="text-center" data-testid={`card-disease-category-${index}`}>
            <CardContent className="p-6">
              <div className="text-4xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{category.title[language]}</h3>
              <p className="text-2xl font-bold text-primary">{category.percentage}%</p>
              <p className="text-muted-foreground">{category.description[language]}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Common Diseases */}
      <div className="space-y-6 mb-8">
        <h3 className="text-2xl font-semibold">
          {language === 'en' ? 'Common Plant Diseases in Jordan' : 'أمراض النباتات الشائعة في الأردن'}
        </h3>
        
        {diseases.map((disease, index) => (
          <Card key={disease.id} data-testid={`card-disease-${disease.id}`}>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                  <img 
                    src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
                    alt={disease.name[language]}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="lg:col-span-2">
                  <h4 className="text-xl font-semibold mb-3">{disease.name[language]}</h4>
                  <p className="text-muted-foreground mb-4">{disease.description[language]}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium mb-2">
                        {disease.symptoms ? (language === 'en' ? 'Symptoms:' : 'الأعراض:') :
                         disease.conditions ? (language === 'en' ? 'Conditions:' : 'الظروف:') :
                         (language === 'en' ? 'Transmission:' : 'الانتقال:')}
                      </h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {(disease.symptoms || disease.conditions || disease.transmission)?.map((item: any, itemIndex: number) => (
                          <li key={itemIndex}>{item[language]}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">
                        {disease.management ? (language === 'en' ? 'Management:' : 'الإدارة:') :
                         disease.control ? (language === 'en' ? 'Control:' : 'السيطرة:') :
                         (language === 'en' ? 'Prevention:' : 'الوقاية:')}
                      </h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {(disease.management || disease.control || disease.prevention)?.map((item: any, itemIndex: number) => (
                          <li key={itemIndex}>{item[language]}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Integrated Pest Management */}
      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Integrated Pest Management (IPM)' : 'الإدارة المتكاملة للآفات'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ipmStrategies.map((strategy, index) => {
              const IconComponent = strategy.icon;
              return (
                <div key={index} className="text-center" data-testid={`card-ipm-strategy-${index}`}>
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <IconComponent className="text-primary text-2xl h-8 w-8" />
                  </div>
                  <h4 className="font-semibold mb-2">{strategy.title[language]}</h4>
                  <p className="text-sm text-muted-foreground">{strategy.description[language]}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
