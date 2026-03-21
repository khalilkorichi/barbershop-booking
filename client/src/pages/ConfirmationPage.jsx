import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import BookingConfirm from '../components/booking/BookingConfirm';
import SocialContact from '../components/booking/SocialContact';
import Button from '../components/ui/Button';

const ConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking, contactChannels } = location.state || {};

  if (!booking) {
    return (
      <div className="min-h-screen bg-bg-dark flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-text-secondary text-lg mb-4">لا يوجد حجز لعرضه</p>
          <Button onClick={() => navigate('/')} icon={<ArrowRight className="w-4 h-4" />}>
            العودة للرئيسية
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <BookingConfirm booking={booking} />
          <SocialContact
            booking={booking}
            contactChannels={contactChannels}
          />

          <div className="mt-8 text-center">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              العودة للصفحة الرئيسية
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ConfirmationPage;
