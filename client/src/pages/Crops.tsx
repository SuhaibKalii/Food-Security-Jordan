import { useState } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowLeft } from 'lucide-react';
import foodSecurityData from '@/data/foodSecurityData.json';
import type { Crop } from '@shared/schema';

export default function Crops() {
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const crops: Crop[] = foodSecurityData.crops as Crop[];

  const filteredCrops = crops.filter(crop => {
    const matchesSearch = crop.name[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
                         crop.description[language].toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || crop.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const filters = [
    { value: 'all', label: { en: 'All', ar: 'الكل' } },
    { value: 'cereals', label: { en: 'Cereals', ar: 'الحبوب' } },
    { value: 'vegetables', label: { en: 'Vegetables', ar: 'الخضروات' } },
    { value: 'fruits', label: { en: 'Fruits', ar: 'الفواكه' } }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'abundant':
      case 'وفير':
      case 'traditional':
      case 'تقليدي':
        return 'text-green-600';
      case 'commercial':
      case 'تجاري':
      case 'export':
      case 'تصدير':
        return 'text-blue-600';
      case 'moderate':
      case 'متوسط':
        return 'text-yellow-600';
      case 'premium':
      case 'ممتاز':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">{t('Crops & Cultivation')}</h2>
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

      {/* Search and Filter Section */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder={t('Search crops...')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="input-crop-search"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {filters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={selectedFilter === filter.value ? "default" : "secondary"}
                  onClick={() => setSelectedFilter(filter.value)}
                  data-testid={`button-filter-${filter.value}`}
                >
                  {filter.label[language]}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Crops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCrops.map((crop) => (
          <Card key={crop.id} data-testid={`card-crop-${crop.id}`}>
            <CardContent className="p-6">
              <img 
                src={crop.image} 
                alt={crop.name[language]}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{crop.name[language]}</h3>
              <p className="text-muted-foreground mb-4">{crop.description[language]}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>{language === 'en' ? 'Season:' : 'الموسم:'}</span>
                  <span>{crop.season[language]}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'en' ? 'Area:' : 'المساحة:'}</span>
                  <span>{crop.area}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'en' ? 'Status:' : 'الحالة:'}</span>
                  <span className={getStatusColor(crop.status[language])}>
                    {crop.status[language]}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCrops.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {language === 'en' ? 'No crops found matching your search criteria.' : 'لم يتم العثور على محاصيل تطابق معايير البحث الخاصة بك.'}
          </p>
        </div>
      )}
    </main>
  );
}
