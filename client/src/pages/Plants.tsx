import { useState } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowLeft } from 'lucide-react';
import foodSecurityData from '@/data/foodSecurityData.json';
import type { Plant } from '@shared/schema';

export default function Plants() {
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const plants: Plant[] = foodSecurityData.plants as Plant[];

  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.name[language].toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plant.description[language].toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || plant.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const filters = [
    { value: 'all', label: { en: 'All', ar: 'الكل' } },
    { value: 'native', label: { en: 'Native', ar: 'محلية' } },
    { value: 'rare', label: { en: 'Rare', ar: 'نادرة' } },
    { value: 'endangered', label: { en: 'Endangered', ar: 'مهددة' } }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'native':
      case 'محلي':
        return 'text-green-600';
      case 'rare':
      case 'نادر':
        return 'text-yellow-600';
      case 'endangered':
      case 'مهدد بالانقراض':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">{t('Plants & Biodiversity')}</h2>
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
                placeholder={t('Search plants...')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="input-plant-search"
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

      {/* Plants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlants.map((plant) => (
          <Card key={plant.id} data-testid={`card-plant-${plant.id}`}>
            <CardContent className="p-6">
              <img 
                src={plant.image} 
                alt={plant.name[language]}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{plant.name[language]}</h3>
              <p className="text-muted-foreground mb-4">{plant.description[language]}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>{language === 'en' ? 'Status:' : 'الحالة:'}</span>
                  <span className={getStatusColor(plant.status[language])}>
                    {plant.status[language]}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'en' ? 'Habitat:' : 'الموطن:'}</span>
                  <span>{plant.habitat[language]}</span>
                </div>
                {plant.bloom && (
                  <div className="flex justify-between">
                    <span>{language === 'en' ? 'Bloom:' : 'الإزهار:'}</span>
                    <span>{plant.bloom[language]}</span>
                  </div>
                )}
                {plant.importance && (
                  <div className="flex justify-between">
                    <span>{language === 'en' ? 'Importance:' : 'الأهمية:'}</span>
                    <span>{plant.importance[language]}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPlants.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {language === 'en' ? 'No plants found matching your search criteria.' : 'لم يتم العثور على نباتات تطابق معايير البحث الخاصة بك.'}
          </p>
        </div>
      )}
    </main>
  );
}
