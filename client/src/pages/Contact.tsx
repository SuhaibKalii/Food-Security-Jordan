import { useState } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { InsertFeedback } from '@shared/schema';

export default function Contact() {
  const [, setLocation] = useLocation();
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    subject: '',
    message: '',
    agreement: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    { value: 'irrigation', label: { en: 'Irrigation Systems', ar: 'أنظمة الري' } },
    { value: 'crops', label: { en: 'Crop Production', ar: 'إنتاج المحاصيل' } },
    { value: 'technology', label: { en: 'Agricultural Technology', ar: 'التكنولوجيا الزراعية' } },
    { value: 'policy', label: { en: 'Policy Suggestions', ar: 'اقتراحات السياسة' } },
    { value: 'other', label: { en: 'Other', ar: 'أخرى' } }
  ];

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = language === 'en' ? 'Name is required' : 'الاسم مطلوب';
    }

    if (!formData.email.trim()) {
      newErrors.email = language === 'en' ? 'Email is required' : 'البريد الإلكتروني مطلوب';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = language === 'en' ? 'Please enter a valid email address' : 'يرجى إدخال عنوان بريد إلكتروني صحيح';
    }

    if (!formData.category) {
      newErrors.category = language === 'en' ? 'Please select a category' : 'يرجى اختيار فئة';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = language === 'en' ? 'Subject is required' : 'الموضوع مطلوب';
    }

    if (!formData.message.trim()) {
      newErrors.message = language === 'en' ? 'Message is required' : 'الرسالة مطلوبة';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = language === 'en' ? 'Message must be at least 10 characters long' : 'يجب أن تكون الرسالة 10 أحرف على الأقل';
    }

    if (!formData.agreement) {
      newErrors.agreement = language === 'en' ? 'Please agree to share your feedback' : 'يرجى الموافقة على مشاركة ملاحظاتك';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Save to localStorage for persistence
      const feedback: InsertFeedback = {
        name: formData.name,
        email: formData.email,
        category: formData.category as any,
        subject: formData.subject,
        message: formData.message
      };

      const existingFeedback = JSON.parse(localStorage.getItem('feedback') || '[]');
      const feedbackWithId = {
        ...feedback,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('feedback', JSON.stringify([...existingFeedback, feedbackWithId]));

      setIsSubmitted(true);
      
      toast({
        title: language === 'en' ? 'Success!' : 'نجح!',
        description: language === 'en' 
          ? 'Your feedback has been submitted successfully.' 
          : 'تم إرسال ملاحظاتك بنجاح.',
      });

    } catch (error) {
      toast({
        title: language === 'en' ? 'Error' : 'خطأ',
        description: language === 'en' 
          ? 'There was an error submitting your feedback. Please try again.' 
          : 'حدث خطأ في إرسال ملاحظاتك. يرجى المحاولة مرة أخرى.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (isSubmitted) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardContent className="p-8 text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">
                {language === 'en' ? 'Thank You!' : 'شكراً لك!'}
              </h2>
              <p className="text-muted-foreground mb-6">
                {language === 'en' 
                  ? 'Your feedback has been received and will be reviewed by our team.'
                  : 'تم استلام ملاحظاتك وسيقوم فريقنا بمراجعتها.'
                }
              </p>
              <Button onClick={() => setLocation('/')} data-testid="button-back-home">
                {t('Back to Home')}
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">{t('Submit Your Feedback')}</h2>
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

      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>{t('Submit Your Feedback')}</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <p className="text-muted-foreground mb-6">
              {language === 'en'
                ? 'Share your insights, suggestions, or experiences related to food security and sustainable agriculture in Jordan.'
                : 'شارك رؤيتك واقتراحاتك أو تجاربك المتعلقة بالأمن الغذائي والزراعة المستدامة في الأردن.'
              }
            </p>

            <form onSubmit={handleSubmit} className="space-y-6" data-testid="form-feedback">
              {/* Name Field */}
              <div>
                <Label htmlFor="name">{t('Full Name')}</Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder={t('Enter your full name')}
                  className={errors.name ? 'border-red-500' : ''}
                  data-testid="input-name"
                />
                {errors.name && <span className="text-red-600 text-sm">{errors.name}</span>}
              </div>

              {/* Email Field */}
              <div>
                <Label htmlFor="email">{t('Email Address')}</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder={t('Enter your email address')}
                  className={errors.email ? 'border-red-500' : ''}
                  data-testid="input-email"
                />
                {errors.email && <span className="text-red-600 text-sm">{errors.email}</span>}
              </div>

              {/* Category Field */}
              <div>
                <Label htmlFor="category">{t('Feedback Category')}</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => handleInputChange('category', value)}
                  data-testid="select-category"
                >
                  <SelectTrigger className={errors.category ? 'border-red-500' : ''}>
                    <SelectValue placeholder={t('Select a category')} />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label[language]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && <span className="text-red-600 text-sm">{errors.category}</span>}
              </div>

              {/* Subject Field */}
              <div>
                <Label htmlFor="subject">{t('Subject')}</Label>
                <Input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  placeholder={t('Brief subject of your feedback')}
                  className={errors.subject ? 'border-red-500' : ''}
                  data-testid="input-subject"
                />
                {errors.subject && <span className="text-red-600 text-sm">{errors.subject}</span>}
              </div>

              {/* Message Field */}
              <div>
                <Label htmlFor="message">{t('Your Message')}</Label>
                <Textarea
                  id="message"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder={t('Share your detailed feedback')}
                  className={errors.message ? 'border-red-500' : ''}
                  data-testid="textarea-message"
                />
                {errors.message && <span className="text-red-600 text-sm">{errors.message}</span>}
              </div>

              {/* Agreement Checkbox */}
              <div className="flex items-start space-x-3 rtl:space-x-reverse">
                <Checkbox
                  id="agreement"
                  checked={formData.agreement}
                  onCheckedChange={(checked) => handleInputChange('agreement', checked as boolean)}
                  data-testid="checkbox-agreement"
                />
                <Label htmlFor="agreement" className="text-sm text-muted-foreground">
                  {language === 'en'
                    ? 'I agree to share my feedback for research and policy development purposes related to food security in Jordan.'
                    : 'أوافق على مشاركة ملاحظاتي لأغراض البحث وتطوير السياسات المتعلقة بالأمن الغذائي في الأردن.'
                  }
                </Label>
              </div>
              {errors.agreement && <span className="text-red-600 text-sm">{errors.agreement}</span>}

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full"
                disabled={isSubmitting}
                data-testid="button-submit-feedback"
              >
                {isSubmitting 
                  ? (language === 'en' ? 'Submitting...' : 'جاري الإرسال...')
                  : t('Submit Feedback')
                }
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
