import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Droplets, TrendingUp, Calendar, Wind, BarChart3, Leaf } from 'lucide-react';

export default function VerticalFarming() {
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();

  const technologies = [
    {
      title: { en: 'Hydroponics', ar: 'الزراعة المائية' },
      description: { 
        en: 'Soil-less growing method using nutrient-rich water solutions, reducing water consumption by 90%.',
        ar: 'طريقة زراعة بدون تربة باستخدام محاليل مياه غنية بالمغذيات، مما يقلل استهلاك المياه بنسبة 90%.'
      },
      features: [
        { en: '90% less water usage', ar: 'استخدام أقل للمياه بنسبة 90%', icon: Droplets },
        { en: 'Faster growth rates', ar: 'معدلات نمو أسرع', icon: TrendingUp },
        { en: 'Year-round production', ar: 'إنتاج على مدار السنة', icon: Calendar }
      ],
      image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300'
    },
    {
      title: { en: 'Aeroponics', ar: 'الزراعة الهوائية' },
      description: { 
        en: 'Advanced system where plants grow in air with roots misted with nutrients, maximizing oxygen exposure.',
        ar: 'نظام متقدم حيث تنمو النباتات في الهواء مع رش الجذور بالمغذيات، مما يزيد من التعرض للأكسجين.'
      },
      features: [
        { en: 'Optimal oxygen delivery', ar: 'توصيل مثالي للأكسجين', icon: Wind },
        { en: 'Maximum yield potential', ar: 'أقصى إمكانية للإنتاج', icon: BarChart3 },
        { en: 'Disease-free environment', ar: 'بيئة خالية من الأمراض', icon: Leaf }
      ],
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300'
    }
  ];

  const jordanInitiatives = [
    {
      title: { en: 'Ardi Project', ar: 'مشروع أردي' },
      description: { 
        en: 'National initiative promoting local food production through advanced farming techniques.',
        ar: 'مبادرة وطنية لتعزيز الإنتاج الغذائي المحلي من خلال تقنيات الزراعة المتقدمة.'
      }
    },
    {
      title: { en: 'Habaq Cooperative', ar: 'تعاونية حبق' },
      description: { 
        en: 'Women-led initiative focusing on herb cultivation using sustainable methods.',
        ar: 'مبادرة تقودها النساء تركز على زراعة الأعشاب باستخدام طرق مستدامة.'
      }
    },
    {
      title: { en: 'GreenSpin System', ar: 'نظام جرين سبين' },
      description: { 
        en: 'Innovative water management system reducing agricultural water consumption significantly.',
        ar: 'نظام إدارة مياه مبتكر يقلل من استهلاك المياه الزراعية بشكل كبير.'
      }
    }
  ];

  const comparisonData = [
    {
      aspect: { en: 'Water Usage', ar: 'استخدام المياه' },
      traditional: { en: 'High', ar: 'مرتفع', color: 'text-red-600' },
      vertical: { en: '90% Less', ar: '90% أقل', color: 'text-green-600' }
    },
    {
      aspect: { en: 'Land Required', ar: 'الأرض المطلوبة' },
      traditional: { en: 'Extensive', ar: 'واسعة', color: 'text-red-600' },
      vertical: { en: '95% Less', ar: '95% أقل', color: 'text-green-600' }
    },
    {
      aspect: { en: 'Pesticide Use', ar: 'استخدام المبيدات' },
      traditional: { en: 'Required', ar: 'مطلوبة', color: 'text-yellow-600' },
      vertical: { en: 'None', ar: 'لا توجد', color: 'text-green-600' }
    },
    {
      aspect: { en: 'Yield per m²', ar: 'الإنتاج لكل متر مربع' },
      traditional: { en: 'Standard', ar: 'قياسي', color: 'text-yellow-600' },
      vertical: { en: '10x Higher', ar: '10 أضعاف أعلى', color: 'text-green-600' }
    }
  ];

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">{t('Vertical Farming')}</h2>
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

      {/* Innovation Overview */}
      <Card className="mb-8">
        <CardContent className="p-8">
          <img 
            src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400"
            alt="Vertical farming facility"
            className="w-full h-64 object-cover rounded-lg mb-6"
          />
          <h3 className="text-2xl font-semibold mb-4">
            {language === 'en' ? 'Revolutionary Growing Techniques' : 'تقنيات الزراعة الثورية'}
          </h3>
          <p className="text-muted-foreground text-lg leading-relaxed">
            {language === 'en'
              ? 'Jordan is embracing innovative agricultural technologies to maximize food production while minimizing water usage. Vertical farming represents a crucial solution for land-scarce regions.'
              : 'الأردن يتبنى التقنيات الزراعية المبتكرة لزيادة الإنتاج الغذائي إلى أقصى حد مع تقليل استخدام المياه. تمثل الزراعة العمودية حلاً بالغ الأهمية للمناطق النادرة الأراضي.'
            }
          </p>
        </CardContent>
      </Card>

      {/* Technologies Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {technologies.map((tech, index) => (
          <Card key={index} data-testid={`card-technology-${index}`}>
            <CardContent className="p-6">
              <img 
                src={tech.image}
                alt={tech.title[language]}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-3">{tech.title[language]}</h3>
              <p className="text-muted-foreground mb-4">{tech.description[language]}</p>
              <div className="space-y-3">
                {tech.features.map((feature, featureIndex) => {
                  const IconComponent = feature.icon;
                  return (
                    <div key={featureIndex} className="flex items-center">
                      <IconComponent className="h-5 w-5 text-primary mr-3 rtl:ml-3" />
                      <span>{feature[language]}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Jordan Initiatives */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>
            {language === 'en' ? "Jordan's Innovation Projects" : 'مشاريع الابتكار في الأردن'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jordanInitiatives.map((initiative, index) => (
              <div key={index} className="p-4 bg-accent rounded-lg" data-testid={`card-initiative-${index}`}>
                <h4 className="font-semibold text-accent-foreground mb-2">
                  {initiative.title[language]}
                </h4>
                <p className="text-sm text-accent-foreground/80">
                  {initiative.description[language]}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Benefits Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>
            {language === 'en' ? 'Traditional vs. Vertical Farming' : 'الزراعة التقليدية مقابل الزراعة العمودية'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left" data-testid="table-farming-comparison">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4">
                    {language === 'en' ? 'Aspect' : 'الجانب'}
                  </th>
                  <th className="py-3 px-4">
                    {language === 'en' ? 'Traditional' : 'التقليدية'}
                  </th>
                  <th className="py-3 px-4">
                    {language === 'en' ? 'Vertical' : 'العمودية'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index} className="border-b border-border/50">
                    <td className="py-3 px-4">{row.aspect[language]}</td>
                    <td className={`py-3 px-4 ${row.traditional.color}`}>
                      {row.traditional[language]}
                    </td>
                    <td className={`py-3 px-4 ${row.vertical.color}`}>
                      {row.vertical[language]}
                    </td>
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
