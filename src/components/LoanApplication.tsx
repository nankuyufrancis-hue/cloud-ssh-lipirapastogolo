import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Upload, FileText, CreditCard, Building, CheckCircle, AlertCircle } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

interface LoanApplicationProps {
  product: Product;
  loanTerm: number;
  onNext: () => void;
  onBack: () => void;
}

interface BankDetails {
  bankName: string;
  accountNumber: string;
  accountType: string;
  branchCode: string;
}

interface DocumentUpload {
  id: string;
  name: string;
  uploaded: boolean;
  required: boolean;
}

const LoanApplication: React.FC<LoanApplicationProps> = ({ product, loanTerm, onNext, onBack }) => {
  const [bankDetails, setBankDetails] = useState<BankDetails>({
    bankName: '',
    accountNumber: '',
    accountType: '',
    branchCode: ''
  });

  const [documents, setDocuments] = useState<DocumentUpload[]>([
    { id: 'id', name: 'National ID Copy', uploaded: false, required: true },
    { id: 'payslip', name: 'Recent Payslip', uploaded: false, required: true },
    { id: 'bank_statement', name: 'Bank Statement (3 months)', uploaded: false, required: true },
    { id: 'employment', name: 'Employment Letter', uploaded: false, required: true },
    { id: 'proof_address', name: 'Proof of Address', uploaded: false, required: false },
    { id: 'tax_clearance', name: 'Tax Clearance Certificate', uploaded: false, required: false }
  ]);

  const [agreed, setAgreed] = useState(false);

  const monthlyPayment = (product.price * 1.15) / loanTerm;
  const totalAmount = product.price * 1.15;
  const interestAmount = totalAmount - product.price;

  const handleDocumentUpload = (docId: string) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === docId ? { ...doc, uploaded: !doc.uploaded } : doc
      )
    );
  };

  const handleBankDetailsChange = (field: keyof BankDetails, value: string) => {
    setBankDetails(prev => ({ ...prev, [field]: value }));
  };

  const requiredDocsUploaded = documents.filter(doc => doc.required).every(doc => doc.uploaded);
  const bankDetailsComplete = Object.values(bankDetails).every(value => value.trim() !== '');
  const canSubmit = requiredDocsUploaded && bankDetailsComplete && agreed;

  const handleSubmit = () => {
    if (canSubmit) {
      onNext();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/40 shadow-xl">
          <div className="flex items-center mb-6">
            <button onClick={onBack} className="mr-4">
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <h1 className="text-3xl font-bold text-gray-800">Loan Application</h1>
          </div>

          {/* Product Summary */}
          <div className="bg-blue-50/80 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-gray-800 mb-3">Loan Summary</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Product</p>
                <p className="font-semibold">{product.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Product Cost</p>
                <p className="font-semibold">{product.price.toLocaleString()} MWK</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Loan Term</p>
                <p className="font-semibold">{loanTerm} months</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Monthly Payment</p>
                <p className="font-semibold text-blue-600">{monthlyPayment.toLocaleString('en-US', { maximumFractionDigits: 0 })} MWK</p>
              </div>
            </div>
          </div>

          {/* Bank Details */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Building className="w-5 h-5 mr-2" />
              Bank Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bank Name</label>
                <select
                  value={bankDetails.bankName}
                  onChange={(e) => handleBankDetailsChange('bankName', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Bank</option>
                  <option value="Standard Bank">Standard Bank</option>
                  <option value="FDH Bank">FDH Bank</option>
                  <option value="National Bank">National Bank</option>
                  <option value="NBS Bank">NBS Bank</option>
                  <option value="MyBucks Bank">MyBucks Bank</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Number</label>
                <input
                  type="text"
                  value={bankDetails.accountNumber}
                  onChange={(e) => handleBankDetailsChange('accountNumber', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter account number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
                <select
                  value={bankDetails.accountType}
                  onChange={(e) => handleBankDetailsChange('accountType', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Type</option>
                  <option value="Savings">Savings Account</option>
                  <option value="Current">Current Account</option>
                  <option value="Salary">Salary Account</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Branch Code</label>
                <input
                  type="text"
                  value={bankDetails.branchCode}
                  onChange={(e) => handleBankDetailsChange('branchCode', e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter branch code"
                />
              </div>
            </div>
          </div>

          {/* Document Upload */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              Required Documents
            </h3>
            <div className="space-y-3">
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 bg-white/50 rounded-xl border">
                  <div className="flex items-center">
                    {doc.uploaded ? (
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    ) : (
                      <AlertCircle className={`w-5 h-5 mr-3 ${doc.required ? 'text-red-500' : 'text-gray-400'}`} />
                    )}
                    <div>
                      <p className="font-medium text-gray-800">{doc.name}</p>
                      <p className="text-sm text-gray-600">
                        {doc.required ? 'Required' : 'Optional'}
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleDocumentUpload(doc.id)}
                    variant={doc.uploaded ? "default" : "outline"}
                    size="sm"
                    className="flex items-center"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {doc.uploaded ? 'Uploaded' : 'Upload'}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Terms Agreement */}
          <div className="mb-6">
            <label className="flex items-start space-x-3">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-1"
              />
              <span className="text-sm text-gray-700">
                I agree to the <span className="text-blue-600 underline">Terms and Conditions</span> and 
                <span className="text-blue-600 underline"> Privacy Policy</span>. I understand that this loan 
                carries a 15% annual interest rate and I am responsible for monthly payments of{' '}
                <span className="font-semibold">{monthlyPayment.toLocaleString('en-US', { maximumFractionDigits: 0 })} MWK</span> 
                for {loanTerm} months.
              </span>
            </label>
          </div>

          <Button 
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 disabled:bg-gray-300 text-white py-3 rounded-xl font-semibold"
          >
            SUBMIT LOAN APPLICATION
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LoanApplication;