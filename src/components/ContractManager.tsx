import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Download, Mail, Phone, FileText, Calendar, DollarSign, User } from 'lucide-react';

interface Contract {
  id: string;
  productName: string;
  loanAmount: number;
  monthlyPayment: number;
  term: number;
  interestRate: number;
  startDate: string;
  status: 'active' | 'completed' | 'pending';
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    bankAccount: string;
  };
}

interface ContractManagerProps {
  contract: Contract;
  onSaveToPhone: () => void;
  onEmailContract: () => void;
}

const ContractManager: React.FC<ContractManagerProps> = ({ 
  contract, 
  onSaveToPhone, 
  onEmailContract 
}) => {
  const [isSaving, setIsSaving] = useState(false);
  const [isEmailing, setIsEmailing] = useState(false);

  const handleSaveToPhone = async () => {
    setIsSaving(true);
    // Simulate saving to phone
    await new Promise(resolve => setTimeout(resolve, 2000));
    onSaveToPhone();
    setIsSaving(false);
  };

  const handleEmailContract = async () => {
    setIsEmailing(true);
    // Simulate emailing
    await new Promise(resolve => setTimeout(resolve, 2000));
    onEmailContract();
    setIsEmailing(false);
  };

  const totalAmount = contract.monthlyPayment * contract.term;
  const totalInterest = totalAmount - contract.loanAmount;

  return (
    <div className="space-y-6">
      {/* Contract Header */}
      <Card className="glass-morphism border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <FileText className="w-6 h-6" />
                Loan Contract #{contract.id}
              </CardTitle>
              <p className="text-muted-foreground mt-1">
                {contract.productName}
              </p>
            </div>
            <Badge 
              variant={
                contract.status === 'active' ? 'default' : 
                contract.status === 'completed' ? 'secondary' : 'outline'
              }
              className="text-lg px-4 py-2"
            >
              {contract.status.toUpperCase()}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Contract Details */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="glass-morphism border-white/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Loan Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Loan Amount</p>
                <p className="font-semibold text-lg">MWK {contract.loanAmount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Interest Rate</p>
                <p className="font-semibold text-lg">{contract.interestRate}% APR</p>
              </div>
              <div>
                <p className="text-muted-foreground">Monthly Payment</p>
                <p className="font-semibold text-lg">MWK {contract.monthlyPayment.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Loan Term</p>
                <p className="font-semibold text-lg">{contract.term} months</p>
              </div>
              <div>
                <p className="text-muted-foreground">Total Interest</p>
                <p className="font-semibold text-lg text-orange-600">MWK {totalInterest.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Total Amount</p>
                <p className="font-semibold text-lg">MWK {totalAmount.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism border-white/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              Customer Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <p className="text-muted-foreground text-sm">Full Name</p>
                <p className="font-semibold">{contract.customerInfo.name}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Email Address</p>
                <p className="font-semibold">{contract.customerInfo.email}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Phone Number</p>
                <p className="font-semibold">{contract.customerInfo.phone}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Bank Account</p>
                <p className="font-semibold">{contract.customerInfo.bankAccount}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Contract Date</p>
                <p className="font-semibold flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {contract.startDate}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <Card className="glass-morphism border-white/20">
        <CardHeader>
          <CardTitle>Contract Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <Button
              onClick={handleSaveToPhone}
              disabled={isSaving}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 rounded-xl font-semibold"
            >
              <Download className="w-5 h-5 mr-2" />
              {isSaving ? 'Saving to Phone...' : 'Save to Phone'}
            </Button>
            
            <Button
              onClick={handleEmailContract}
              disabled={isEmailing}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 rounded-xl font-semibold"
            >
              <Mail className="w-5 h-5 mr-2" />
              {isEmailing ? 'Sending Email...' : 'Email Contract'}
            </Button>
          </div>
          
          <div className="mt-4 p-4 bg-blue-50/50 rounded-lg border border-blue-200/50">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> Your contract will be automatically saved to your device and emailed to your registered address. 
              Keep this document safe for your records and future reference.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContractManager;