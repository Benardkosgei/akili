import axios from 'axios';
import { MPESA_BACKEND_URL } from '../config/constants';

export interface MPesaPaymentRequest {
  phoneNumber: string;
  amount: number;
  accountReference: string;
  transactionDesc: string;
}

export interface MPesaPaymentResponse {
  success: boolean;
  checkoutRequestId?: string;
  message?: string;
}

export const MPesaService = {
  async initiateSTKPush(request: MPesaPaymentRequest): Promise<MPesaPaymentResponse> {
    try {
      const response = await axios.post(`${MPESA_BACKEND_URL}/mpesa/stkpush`, {
        phone_number: request.phoneNumber,
        amount: request.amount,
        account_reference: request.accountReference,
        transaction_desc: request.transactionDesc,
      });

      return {
        success: response.data.success,
        checkoutRequestId: response.data.checkout_request_id,
        message: response.data.message,
      };
    } catch (error: any) {
      console.error('M-Pesa STK Push error:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Payment failed',
      };
    }
  },

  async verifyPayment(checkoutRequestId: string): Promise<boolean> {
    try {
      const response = await axios.post(`${MPESA_BACKEND_URL}/mpesa/verify`, {
        checkout_request_id: checkoutRequestId,
      });

      return response.data.success && response.data.status === 'completed';
    } catch (error) {
      console.error('M-Pesa verification error:', error);
      return false;
    }
  },

  formatPhoneNumber(phone: string): string {
    // Convert 0712345678 to 254712345678
    if (phone.startsWith('0')) {
      return '254' + phone.substring(1);
    }
    if (!phone.startsWith('254')) {
      return '254' + phone;
    }
    return phone;
  },
};
