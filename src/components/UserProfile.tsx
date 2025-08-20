import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Upload, Download, User, Phone, Mail, MapPin, CreditCard } from 'lucide-react';

interface UserProfileProps {
  onBack: () => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ onBack }) => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+265 999 123 456',
    address: 'Lilongwe, Malawi',
    bankAccount: '**** **** **** 1234'
  });

  const [contracts] = useState([
    { id: 1, product: 'iPhone 15 Pro', amount: 'MWK 2,500,000', status: 'Active', date: '2024-01-15' },
    { id: 2, product: 'MacBook Pro', amount: 'MWK 3,200,000', status: 'Completed', date: '2023-12-01' },
    { id: 3, product: 'Gaming Setup', amount: 'MWK 1,800,000', status: 'Pending', date: '2024-01-20' }
  ]);

  const handleFileUpload = (type: string) => {
    // Simulate file upload
    alert(`${type} uploaded successfully!`);
  };

  const downloadContract = (contractId: number) => {
    // Simulate contract download
    alert(`Contract ${contractId} downloaded successfully!`);
  };

  return (
    <div className="min-h-screen p-4 space-y-6">
      <div className="max-w-4xl mx-auto">
        <Button onClick={onBack} variant="outline" className="mb-6">
          ← Back to App
        </Button>

        {/* Profile Header */}
        <Card className="glass-morphism border-white/20">
          <CardHeader>
            <div className="flex items-center space-x-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-2xl">{profile.name}</CardTitle>
                <p className="text-muted-foreground">Premium Member</p>
                <Badge variant="secondary" className="mt-2">Verified Account</Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Profile Information */}
          <Card className="glass-morphism border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Profile Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <Input value={profile.email} readOnly />
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <Input value={profile.phone} readOnly />
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <Input value={profile.address} readOnly />
                </div>
                <div className="flex items-center gap-3">
                  <CreditCard className="w-4 h-4 text-muted-foreground" />
                  <Input value={profile.bankAccount} readOnly />
                </div>
              </div>
              <Button className="w-full">Edit Profile</Button>
            </CardContent>
          </Card>

          {/* Document Upload */}
          <Card className="glass-morphism border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Document Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                <Button 
                  variant="outline" 
                  className="justify-start"
                  onClick={() => handleFileUpload('ID Document')}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload ID Document
                </Button>
                <Button 
                  variant="outline" 
                  className="justify-start"
                  onClick={() => handleFileUpload('Bank Statement')}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Bank Statement
                </Button>
                <Button 
                  variant="outline" 
                  className="justify-start"
                  onClick={() => handleFileUpload('Payslip')}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Payslip
                </Button>
                <Button 
                  variant="outline" 
                  className="justify-start"
                  onClick={() => handleFileUpload('Proof of Address')}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Proof of Address
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Loan Contracts */}
        <Card className="glass-morphism border-white/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5" />
              Loan Contracts & History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {contracts.map((contract) => (
                <div key={contract.id} className="flex items-center justify-between p-4 border border-white/20 rounded-lg neumorphism">
                  <div>
                    <h4 className="font-semibold">{contract.product}</h4>
                    <p className="text-sm text-muted-foreground">Amount: {contract.amount}</p>
                    <p className="text-sm text-muted-foreground">Date: {contract.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge 
                      variant={contract.status === 'Active' ? 'default' : contract.status === 'Completed' ? 'secondary' : 'outline'}
                    >
                      {contract.status}
                    </Badge>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => downloadContract(contract.id)}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserProfile;