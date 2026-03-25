import { useState } from 'react';
import { Check, Store, FileText, Package, Building2, UploadCloud, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const STEPS = [
  { id: 1, name: 'Store Details', icon: Store },
  { id: 2, name: 'Documents', icon: FileText },
  { id: 3, name: 'First Product', icon: Package },
  { id: 4, name: 'Bank Setup', icon: Building2 },
];

const OnboardingPage = () => {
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
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-plum-900 mb-4">Start your journey with us</h1>
          <p className="text-charcoal-800 text-lg">Join India's premium curated marketplace in minutes.</p>
        </div>

        {/* Stepper */}
        {currentStep < 5 && (
          <div className="mb-12">
            <div className="flex justify-between relative">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-plum-100 -z-10 -translate-y-1/2 rounded-full"></div>
              <div className="absolute top-1/2 left-0 h-[2px] bg-plum-700 -z-10 -translate-y-1/2 rounded-full transition-all duration-500" 
                   style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}></div>
              
              {STEPS.map((step) => {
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
              <h2 className="text-2xl font-bold text-charcoal-900 mb-6">Tell us about your boutique</h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">Boutique Name</label>
                  <input type="text" className="input-field" placeholder="E.g., Surabhi Creations" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">Instagram Handle (Optional)</label>
                  <input type="text" className="input-field" placeholder="@surabhicreations" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">Primary Category</label>
                  <select className="input-field bg-white">
                    <option>Ethnic Wear</option>
                    <option>Western Wear</option>
                    <option>Jewelry</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">City/Location</label>
                  <input type="text" className="input-field" placeholder="E.g., Jaipur, Rajasthan" />
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Documents */}
          {currentStep === 2 && (
            <div className="p-8 md:p-10 animate-fade-in">
              <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Verify your business</h2>
              <p className="text-sm text-gray-500 mb-6">We verify all sellers to maintain trust on the platform.</p>
              
              <div className="space-y-6">
                <div className="border-2 border-dashed border-plum-200 rounded-xl p-8 text-center hover:bg-plum-50 transition-colors cursor-pointer group">
                  <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-6 h-6 text-plum-600" />
                  </div>
                  <p className="font-semibold text-charcoal-900">Upload GSTIN Certificate</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG up to 5MB</p>
                </div>

                <div className="border-2 border-dashed border-plum-200 rounded-xl p-8 text-center hover:bg-plum-50 transition-colors cursor-pointer group">
                  <div className="mx-auto w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-6 h-6 text-plum-600" />
                  </div>
                  <p className="font-semibold text-charcoal-900">Upload PAN Card</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, JPG or PNG up to 5MB</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: First Product */}
          {currentStep === 3 && (
            <div className="p-8 md:p-10 animate-fade-in">
              <h2 className="text-2xl font-bold text-charcoal-900 mb-2">Add your first product</h2>
              <p className="text-sm text-gray-500 mb-6">Let's get your storefront ready for customers.</p>
              
              <form className="space-y-5">
                <div className="border-2 border-dashed border-plum-200 rounded-xl p-8 text-center hover:bg-plum-50 transition-colors cursor-pointer">
                  <p className="font-semibold text-plum-700">+ Upload Product Photos</p>
                  <p className="text-xs text-gray-400 mt-1">Add clear, well-lit photos of your product</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">Product Title</label>
                  <input type="text" className="input-field" placeholder="E.g., Handwoven Banarasi Lehenga" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal-900 mb-1">Price (₹)</label>
                    <input type="number" className="input-field" placeholder="4999" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-900 mb-1">Stock Quantity</label>
                    <input type="number" className="input-field" placeholder="10" />
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Step 4: Bank Setup */}
          {currentStep === 4 && (
            <div className="p-8 md:p-10 animate-fade-in">
              <h2 className="text-2xl font-bold text-charcoal-900 mb-2">How should we pay you?</h2>
              <p className="text-sm text-gray-500 mb-6">Enter your bank details for automated settlements.</p>
              
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">Account Holder Name</label>
                  <input type="text" className="input-field" placeholder="As per bank records" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">Account Number</label>
                  <input type="password" className="input-field" placeholder="Enter Account Number" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">Confirm Account Number</label>
                  <input type="text" className="input-field" placeholder="Re-enter Account Number" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 mb-1">IFSC Code</label>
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
              <h2 className="text-3xl font-heading font-bold text-plum-900 mb-4">Welcome to BoutiqueKart!</h2>
              <p className="text-charcoal-800 mb-8 max-w-sm mx-auto">
                Your application is under review. You can now access your dashboard and start preparing your catalog.
              </p>
              <Link to="/seller/dashboard" className="btn-primary w-full md:w-auto">
                Go to Dashboard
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
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </button>
              
              <button 
                onClick={handleNext}
                className="btn-primary py-2.5 px-6 rounded-lg font-semibold flex items-center"
              >
                {currentStep === 4 ? 'Complete Onboarding' : 'Continue'} <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;
