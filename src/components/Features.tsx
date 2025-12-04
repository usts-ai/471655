import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: '📸',
      title: 'Scanner intelligent',
      description:
        'Scannez l\'addition papier avec votre téléphone. Notre technologie OCR lit automatiquement tous les plats et prix.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    },
    {
      icon: '🔲',
      title: 'QR Code instantané',
      description:
        'Un QR code est généré automatiquement après le scan, permettant aux clients d\'accéder à leur interface en un clic.',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&q=80',
    },
    {
      icon: '🍽️',
      title: 'Sélection intuitive',
      description:
        'Les clients sélectionnent facilement leurs plats sur leur téléphone. Partagez des plats entre plusieurs personnes.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    },
    {
      icon: '💰',
      title: 'Répartition automatique',
      description:
        'Le montant est automatiquement calculé et réparti entre les participants. Mise à jour en temps réel pour le serveur.',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Fonctionnalités{' '}
            <span className="bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] bg-clip-text text-transparent">
              innovantes
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour simplifier le partage d'addition
            dans votre restaurant
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3, type: 'spring' }}
                  className="absolute top-4 left-4 text-5xl bg-white/90 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center shadow-lg"
                >
                  {feature.icon}
                </motion.div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
