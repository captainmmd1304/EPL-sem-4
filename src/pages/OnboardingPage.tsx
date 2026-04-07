import { useState } from 'react';
import { Check, Store, FileText, Package, Building2, UploadCloud, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const OnboardingPage = () => {
  const { t } = useTranslation();
  const steps = [
    { id: 1, name: t('onboarding.storeDetails'), icon: Store },
    { id: 2, name: t('onboarding.documents'), icon: FileText },
    { id: 3, name: t('onboarding.firstProduct'), icon: Package },
    { id: 4, name: t('onboarding.bankSetup'), icon: Building2 },
  ];
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(curr => curr + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(curr => curr - 1);
  };

  return (
    <div className="bg-ivory-100 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-plum-900 mb-4">{t('onboarding.title')}</h1>
          <p className="text-charcoal-800 text-lg">{t('onboarding.subtitle')}</p>
        </div>

        {/* Stepper */}
        {currentStep < 5 && (
          <div className="mb-12">
            <div className="flex justify-between relative">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-plum-100 -z-10 -translate-y-1/2 rounded-full"></div>
              <div className="absolute top-1/2 left-0 h-[2px] bg-plum-700 -z-10 -translate-y-1/2 rounded-full transition-all duration-500" 
                   style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}></div>
                
              {steps.map((step) => {
                const Icon = step.icon;
                const isCompleted = step.id < currentStep;
                const isCurrent = step.id === currentStep;
                
                return (
                  <div key={step.id} className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 shadow-sm transition-colors duration-300 ${
                      isCompleted ? 'bg-plum-700 border-plum-700 text-white' : 
                      isCurrent ? 'bg-white border-plum-700 text-plum-900 shadow-plum-200/50' : 
                      'bg-white border-plum-100 text-gray-400'
                    }`}>
                      {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                    </div>
                    <span className={`mt-3 text-xs font-semibold uppercase tracking-wider ${
                      isCurrent ? 'text-plum-900' : 'text-gray-500'
                    }`}>
                      {step.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Content Area */}
        <div className="card max-w-2xl mx-auto">
          
          {/* Step 1: Store Details */}
          {currentStep === 1 && (
            <div className="p-8 md:p-10 animate-fade-in">
              <h2 className="text-2xl font-bold text-charcoal-900 mb-6">{t('onboarding.tellUs')}</h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.boutiqueName')}</label>
                  <input type="text" className="input-field" placeholder="E.g., Surabhi Creations" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.instagram')}</label>
                  <input type="text" className="input-field" placeholder="@surabhicreations" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.primaryCategory')}</label>
                  <select className="input-field bg-white">
                    <option>Ethnic Wear</option>
                    <option>Western Wear</option>
                    <option>Jewelry</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.city')}</label>
                  <input type="text" className="input-field" placeholder="E.g., Jaipur, Rajasthan" />
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Documents */}
          {currentStep === 2 && (
            <div className="p-8 md:p-10 animate-fade-in">
              <h2 className="text-2xl font-bold text-charcoal-900 mb-2">{t('onboarding.verifyBusiness')}</h2>
              <p className="text-sm text-gray-500 mb-6">{t('onboarding.verifyText')}</p>
              
              <div className="space-y-6">
                <div className="border-2 border-dashed border-plum-200 rounded-xl p-8 text-center hover:bg-plum-50 transition-colors cursor-pointer group">
                  <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-6 h-6 text-plum-600" />
                  </div>
                  <p className="font-semibold text-charcoal-900">{t('onboarding.uploadGstin')}</p>
                  <p className="text-xs text-gray-400 mt-1">{t('onboarding.fileFormat')}</p>
                </div>

                <div className="border-2 border-dashed border-plum-200 rounded-xl p-8 text-center hover:bg-plum-50 transition-colors cursor-pointer group">
                  <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-6 h-6 text-plum-600" />
                  </div>
                  <p className="font-semibold text-charcoal-900">{t('onboarding.uploadPan')}</p>
                  <p className="text-xs text-gray-400 mt-1">{t('onboarding.fileFormat')}</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: First Product */}
          {currentStep === 3 && (
            <div className="p-8 md:p-10 animate-fade-in">
              <h2 className="text-2xl font-bold text-charcoal-900 mb-2">{t('onboarding.addFirstProduct')}</h2>
              <p className="text-sm text-gray-500 mb-6">{t('onboarding.addFirstProductText')}</p>
              
              <form className="space-y-5">
                <div className="border-2 border-dashed border-plum-200 rounded-xl p-8 text-center hover:bg-plum-50 transition-colors cursor-pointer">
                  <p className="font-semibold text-plum-700">{t('onboarding.uploadPhotos')}</p>
                  <p className="text-xs text-gray-400 mt-1">{t('onboarding.uploadPhotosText')}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.productTitle')}</label>
                  <input type="text" className="input-field" placeholder="E.g., Handwoven Banarasi Lehenga" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.price')}</label>
                    <input type="number" className="input-field" placeholder="4999" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.stockQuantity')}</label>
                    <input type="number" className="input-field" placeholder="10" />
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Step 4: Bank Setup */}
          {currentStep === 4 && (
            <div className="p-8 md:p-10 animate-fade-in">
              <h2 className="text-2xl font-bold text-charcoal-900 mb-2">{t('onboarding.payYou')}</h2>
              <p className="text-sm text-gray-500 mb-6">{t('onboarding.payYouText')}</p>
              
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.accountHolder')}</label>
                  <input type="text" className="input-field" placeholder="As per bank records" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.accountNumber')}</label>
                  <input type="password" className="input-field" placeholder="Enter Account Number" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.confirmAccount')}</label>
                  <input type="text" className="input-field" placeholder="Re-enter Account Number" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">{t('onboarding.ifsc')}</label>
                  <input type="text" className="input-field uppercase" placeholder="HDFC0001234" />
                </div>
              </form>
            </div>
          )}

          {/* Step 5: Success Content */}
          {currentStep === 5 && (
            <div className="p-12 text-center animate-fade-in">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-3xl font-heading font-bold text-plum-900 mb-4">{t('onboarding.welcome')}</h2>
              <p className="text-charcoal-800 mb-8 max-w-sm mx-auto">
                {t('onboarding.reviewText')}
              </p>
              <Link to="/seller/dashboard" className="btn-primary w-full md:w-auto">
                {t('onboarding.goDashboard')}
              </Link>
            </div>
          )}

          {/* Navigation Buttons (Hidden on success) */}
          {currentStep < 5 && (
            <div className="p-6 md:p-8 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center rounded-b-xl">
              <button 
                onClick={handleBack}
                disabled={currentStep === 1}
                className={`flex items-center text-sm font-semibold transition-colors ${currentStep === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-charcoal-800 hover:text-plum-700'}`}
              >
                <ArrowLeft className="w-4 h-4 mr-2" /> {t('onboarding.back')}
              </button>
              
              <button 
                onClick={handleNext}
                className="btn-primary py-2.5 px-6 rounded-lg font-semibold flex items-center"
              >
                {currentStep === 4 ? t('onboarding.completeOnboarding') : t('onboarding.continue')} <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
