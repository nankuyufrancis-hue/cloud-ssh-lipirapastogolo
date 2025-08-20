import React from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, Phone, Mail, MessageCircle, FileText, Clock } from 'lucide-react';

interface ApplicationSuccessProps {
  onBack: () => void;
  productName: string;
  loanAmount: number;
}

const ApplicationSuccess: React.FC<ApplicationSuccessProps> = ({ onBack, productName, loanAmount }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 border border-white/40 shadow-xl text-center">
          <div className="mb-6">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Application Submitted!</h1>
            <p className="text-lg text-gray-600">
              Your loan application for <span className="font-semibold text-blue-600">{productName}</span> has been successfully submitted.
            </p>
          </div>

          <div className="bg-blue-50/80 rounded-xl p-6 mb-6">
            <h3 className="font-semibold text-gray-800 mb-4">Application Details</h3>
            <div className="grid grid-cols-2 gap-4 text-left">
              <div>
                <p className="text-sm text-gray-600">Product</p>
                <p className="font-semibold">{productName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Loan Amount</p>
                <p className="font-semibold">{loanAmount.toLocaleString()} MWK</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Application ID</p>
                <p className="font-semibold">LP-{Date.now().toString().slice(-6)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold text-orange-600 flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  Under Review
                </p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Next Steps</h3>
            <div className="space-y-3 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">1</div>
                <p className="text-gray-700">Our team will review your application within 24-48 hours</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">2</div>
                <p className="text-gray-700">We may contact you for additional verification</p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600">3</div>
                <p className="text-gray-700">Once approved, funds will be disbursed to your account</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Contact Us</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/60 rounded-xl p-4 border">
                <Phone className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Call Us</h4>
                <p className="text-sm text-gray-600">+265 1 234 567</p>
              </div>
              <div className="bg-white/60 rounded-xl p-4 border">
                <Mail className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Email Us</h4>
                <p className="text-sm text-gray-600">support@lipila.mw</p>
              </div>
              <div className="bg-white/60 rounded-xl p-4 border">
                <MessageCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold text-gray-800">Live Chat</h4>
                <p className="text-sm text-gray-600">Available 24/7</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Button 
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold"
            >
              <FileText className="w-5 h-5 mr-2" />
              DOWNLOAD APPLICATION COPY
            </Button>
            <Button 
              onClick={onBack}
              variant="outline"
              className="w-full border-2 border-gray-300 hover:border-gray-400 py-3 rounded-xl font-semibold"
            >
              RETURN TO HOME
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationSuccess;