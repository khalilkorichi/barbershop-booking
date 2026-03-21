import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Facebook } from 'lucide-react';
import { formatDate } from '../../utils/dateHelpers';

const SocialContact = ({ booking, contactChannels, shopName = 'محل الحلاقة' }) => {
  if (!contactChannels) return null;

  const generateWhatsAppMessage = () => {
    const template = contactChannels.whatsapp?.messageTemplate ||
      'مرحباً، أريد تأكيد حجزي ليوم {date} الساعة {time} - {name}';

    return template
      .replace('{date}', formatDate(booking?.date))
      .replace('{time}', booking?.timeSlot || '')
      .replace('{name}', `${booking?.clientFirstName || ''} ${booking?.clientLastName || ''}`);
  };

  const channels = [];

  if (contactChannels.whatsapp?.enabled && contactChannels.whatsapp?.number) {
    const msg = encodeURIComponent(generateWhatsAppMessage());
    const number = contactChannels.whatsapp.number.replace(/\D/g, '');
    channels.push({
      name: 'واتساب',
      icon: <MessageCircle className="w-5 h-5" />,
      url: `https://wa.me/${number}?text=${msg}`,
      color: '#25D366',
      bgColor: '#25D36615',
    });
  }

  if (contactChannels.facebook?.enabled && contactChannels.facebook?.pageUrl) {
    channels.push({
      name: 'فيسبوك',
      icon: <Facebook className="w-5 h-5" />,
      url: contactChannels.facebook.pageUrl,
      color: '#1877F2',
      bgColor: '#1877F215',
    });
  }

  if (contactChannels.phone?.enabled && contactChannels.phone?.number) {
    channels.push({
      name: contactChannels.phone.label || 'اتصل بنا',
      icon: <Phone className="w-5 h-5" />,
      url: `tel:${contactChannels.phone.number}`,
      color: '#22C55E',
      bgColor: '#22C55E15',
    });
  }

  if (channels.length === 0) return null;

  return (
    <div className="mt-6">
      <p className="text-text-secondary text-sm mb-4 text-center">تواصل معنا للتأكيد</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {channels.map((channel) => (
          <motion.a
            key={channel.name}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-3 px-6 py-3 rounded-xl font-semibold transition-all text-sm no-underline"
            style={{
              backgroundColor: channel.bgColor,
              color: channel.color,
              border: `1px solid ${channel.color}30`,
            }}
          >
            {channel.icon}
            {channel.name}
          </motion.a>
        ))}
      </div>
    </div>
  );
};

export default SocialContact;
