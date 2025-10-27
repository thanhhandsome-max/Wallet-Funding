import { useState } from 'react';
import { X, ArrowRight, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Textarea } from '../components/ui/textarea';
import { formatCurrency } from '../data/bankingData';

interface BankTopupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BankTopupModal({ isOpen, onClose }: BankTopupModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    sourceBank: '',
    sourceAccount: '',
    amount: '',
    content: '',
    paymentMethod: 'internet_banking'
  });

  const banks = [
    'Vietcombank', 'BIDV', 'Agribank', 'Techcombank', 'MB Bank',
    'ACB', 'VPBank', 'Sacombank', 'HDBank', 'OCB'
  ];

  const paymentMethods = [
    { value: 'internet_banking', label: 'Internet Banking', description: 'Chuyển khoản qua ngân hàng trực tuyến' },
    { value: 'atm_card', label: 'Thẻ ATM', description: 'Thanh toán bằng thẻ ATM/Debit' },
    { value: 'credit_card', label: 'Thẻ tín dụng', description: 'Thanh toán bằng thẻ tín dụng' },
    { value: 'bank_transfer', label: 'Chuyển khoản ngân hàng', description: 'Chuyển khoản trực tiếp tại ngân hàng' }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    alert('Nạp tiền thành công! Số tiền sẽ được cộng vào tài khoản trong vài phút.');
    onClose();
    setStep(1);
    setFormData({
      sourceBank: '',
      sourceAccount: '',
      amount: '',
      content: '',
      paymentMethod: 'internet_banking'
    });
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <div>
        <Label htmlFor="paymentMethod">Phương thức nạp tiền</Label>
        <Select value={formData.paymentMethod} onValueChange={(value) => handleInputChange('paymentMethod', value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {paymentMethods.map(method => (
              <SelectItem key={method.value} value={method.value}>
                <div className="flex flex-col">
                  <span className="font-medium">{method.label}</span>
                  <span className="text-xs text-gray-500">{method.description}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="sourceBank">Ngân hàng nguồn</Label>
        <Select value={formData.sourceBank} onValueChange={(value) => handleInputChange('sourceBank', value)}>
          <SelectTrigger>
            <SelectValue placeholder="Chọn ngân hàng" />
          </SelectTrigger>
          <SelectContent>
            {banks.map(bank => (
              <SelectItem key={bank} value={bank}>{bank}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {(formData.paymentMethod === 'internet_banking' || formData.paymentMethod === 'bank_transfer') && (
        <div>
          <Label htmlFor="sourceAccount">Số tài khoản nguồn</Label>
          <Input
            id="sourceAccount"
            value={formData.sourceAccount}
            onChange={(e) => handleInputChange('sourceAccount', e.target.value)}
            placeholder="Nhập số tài khoản của bạn"
          />
        </div>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <div>
        <Label htmlFor="amount">Số tiền nạp</Label>
        <Input
          id="amount"
          value={formData.amount}
          onChange={(e) => handleInputChange('amount', e.target.value)}
          placeholder="Nhập số tiền"
          type="number"
        />
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['500000', '1000000', '2000000', '5000000', '10000000', '20000000'].map(amount => (
          <Button
            key={amount}
            variant="outline"
            size="sm"
            onClick={() => handleInputChange('amount', amount)}
            className="text-xs"
          >
            {formatCurrency(parseInt(amount))}
          </Button>
        ))}
      </div>

      <div>
        <Label htmlFor="content">Nội dung nạp tiền</Label>
        <Textarea
          id="content"
          value={formData.content}
          onChange={(e) => handleInputChange('content', e.target.value)}
          placeholder="Nạp tiền vào tài khoản HTD PAY (tùy chọn)"
          rows={3}
        />
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <div className="bg-gray-50 p-4 rounded-lg space-y-3">
        <h3 className="font-semibold text-gray-900 flex items-center">
          <CreditCard className="w-5 h-5 mr-2" />
          Xác nhận thông tin nạp tiền
        </h3>
        
        <div className="flex justify-between">
          <span className="text-gray-600">Phương thức:</span>
          <span className="font-medium">
            {paymentMethods.find(m => m.value === formData.paymentMethod)?.label}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Ngân hàng nguồn:</span>
          <span className="font-medium">{formData.sourceBank}</span>
        </div>

        {formData.sourceAccount && (
          <div className="flex justify-between">
            <span className="text-gray-600">Tài khoản nguồn:</span>
            <span className="font-medium">****{formData.sourceAccount.slice(-4)}</span>
          </div>
        )}

        <div className="flex justify-between">
          <span className="text-gray-600">Tài khoản đích:</span>
          <span className="font-medium">HTD PAY - STK: 11111111</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-600">Số tiền nạp:</span>
          <span className="font-medium text-green-600">{formatCurrency(parseInt(formData.amount) || 0)}</span>
        </div>
        
        {formData.content && (
          <div className="flex justify-between">
            <span className="text-gray-600">Nội dung:</span>
            <span className="font-medium">{formData.content}</span>
          </div>
        )}
        
        <div className="flex justify-between border-t pt-3">
          <span className="text-gray-600">Phí giao dịch:</span>
          <span className="font-medium">Miễn phí</span>
        </div>

        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-sm text-blue-700">
            <strong>Lưu ý:</strong> Sau khi xác nhận, bạn sẽ được chuyển đến trang thanh toán của ngân hàng. 
            Số tiền sẽ được cộng vào tài khoản HTD PAY trong vòng 5-10 phút.
          </p>
        </div>
      </div>
    </div>
  );

  const getStepTitle = () => {
    if (step === 1) return 'Chọn phương thức nạp tiền';
    if (step === 2) return 'Số tiền và nội dung';
    if (step === 3) return 'Xác nhận giao dịch';
    return '';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Nạp tiền từ ngân hàng</span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Progress Steps */}
          <div className="flex items-center justify-center space-x-2">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  stepNumber <= step ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-8 h-0.5 ${stepNumber < step ? 'bg-gray-900' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <h3 className="font-medium text-gray-900">{getStepTitle()}</h3>
          </div>

          {/* Step Content */}
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}

          {/* Navigation Buttons */}
          <div className="flex space-x-3 pt-4">
            {step > 1 && (
              <Button variant="outline" onClick={handleBack} className="flex-1">
                Quay lại
              </Button>
            )}
            {step < 3 ? (
              <Button onClick={handleNext} className="flex-1 bg-gray-900 hover:bg-gray-800">
                Tiếp tục
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="flex-1 bg-gray-900 hover:bg-gray-800">
                Xác nhận nạp tiền
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}