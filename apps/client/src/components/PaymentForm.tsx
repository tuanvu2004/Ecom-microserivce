"use client";

import React from 'react';
import { ShippingFormInputs } from '@repo/types';
import { AlertTriangle, MapPin, DollarSign, CreditCard, Wallet } from 'lucide-react';
import { CardElement } from "@stripe/react-stripe-js";

// Đổi type từ 'bank' sang 'stripe'
type PaymentMethodType = 'cod' | 'stripe';

interface PaymentFormProps {
    shippingData: ShippingFormInputs | null;
    totalAmount: number;
    selectedMethod: PaymentMethodType;
    onMethodChange: (method: PaymentMethodType) => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({
    shippingData,
    selectedMethod,
    onMethodChange
}) => {

    const handleMethodChange = (method: PaymentMethodType) => {
        onMethodChange(method);
    };

    return (
        <div className="flex flex-col gap-8 text-left p-2">
            {/* THÔNG TIN ĐƠN HÀNG */}
            <div className="border p-4 rounded-xl bg-gray-50 shadow-inner">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-gray-800">
                    <MapPin className='w-5 h-5 text-red-500' /> Địa chỉ nhận hàng
                </h3>
                {shippingData ? (
                    <div className='text-sm flex flex-col gap-1 text-gray-800'>
                        <p className="font-bold">{shippingData.name}</p>
                        <p>Số điện thoại: {shippingData.phone}</p>
                        <p>Email: {shippingData.email}</p>
                        <p className="mt-1">{shippingData.address}</p>
                    </div>
                ) : (
                    <div className="flex items-start gap-3 p-3 border border-red-300 rounded-lg bg-red-100 text-red-700">
                        <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                        <p className="font-medium text-sm">
                            Lỗi: Không tìm thấy dữ liệu giao hàng.
                        </p>
                    </div>
                )}
            </div>

            {/* PHƯƠNG THỨC THANH TOÁN */}
            <div>
                <h3 className="font-bold text-xl mb-4 text-gray-800">Chọn phương thức thanh toán</h3>
                <div className="flex flex-col gap-4">

                    {/* LỰA CHỌN STRIPE */}
                    <div 
                        onClick={() => handleMethodChange('stripe')}
                        className={`flex flex-col p-4 border rounded-xl cursor-pointer transition-all duration-200 
                                    ${selectedMethod === 'stripe' ? 'border-blue-500 bg-blue-50 shadow-md' : 'border-gray-200 hover:bg-gray-50'}`}
                    >
                        <div className="flex items-start gap-4">
                            <input
                                type="radio"
                                checked={selectedMethod === 'stripe'}
                                readOnly
                                className="mt-1.5 h-4 w-4 text-blue-600"
                            />
                            <div className="flex flex-col grow">
                                <div className='flex items-center gap-2'>
                                    <CreditCard className='w-5 h-5 text-blue-600' />
                                    <span className="font-bold text-base">Thẻ tín dụng / Ghi nợ (Stripe)</span>
                                </div>
                                <span className="text-sm text-gray-500 mt-1">Hỗ trợ Visa, Mastercard, JCB...</span>
                            </div>
                        </div>

                        {/* HIỂN THỊ FORM NHẬP THẺ KHI ĐƯỢC CHỌN */}
                        {selectedMethod === 'stripe' && (
                            <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg animate-in fade-in slide-in-from-top-2">
                                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Thông tin thẻ</label>
                                <div className="p-3 border rounded-md border-gray-300 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                                    <CardElement options={{
                                        style: {
                                            base: {
                                                fontSize: '16px',
                                                color: '#1f2937',
                                                '::placeholder': { color: '#9ca3af' },
                                            },
                                        },
                                    }} />
                                </div>
                                <p className="text-[10px] text-gray-400 mt-2 italic">Dữ liệu thẻ được bảo mật bởi cổng thanh toán Stripe.</p>
                            </div>
                        )}
                    </div>

                    {/* LỰA CHỌN COD */}
                    <div 
                        onClick={() => handleMethodChange('cod')}
                        className={`flex items-start gap-4 p-4 border rounded-xl cursor-pointer transition-all duration-200 
                                    ${selectedMethod === 'cod' ? 'border-gray-800 bg-gray-50 shadow-md' : 'border-gray-200 hover:bg-gray-50'}`}
                    >
                        <input
                            type="radio"
                            checked={selectedMethod === 'cod'}
                            readOnly
                            className="mt-1.5 h-4 w-4 text-gray-800"
                        />
                        <div className="flex flex-col grow">
                            <div className='flex items-center gap-2'>
                                <Wallet className='w-5 h-5 text-gray-700' />
                                <span className="font-bold text-base">Thanh toán khi nhận hàng (COD)</span>
                            </div>
                            <span className="text-sm text-gray-500 mt-1">Thanh toán bằng tiền mặt khi shipper giao hàng.</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentForm;