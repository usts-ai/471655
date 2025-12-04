import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Scanner l\'addition',
      description:
        'Le serveur utilise son téléphone pour scanner le ticket papier. L\'OCR lit automatiquement toutes les lignes et extrait les plats et prix.',
      icon: '📱',
      color: 'from-[#40E0D0] to-[#00BFFF]',
    },
    {
      number: '02',
      title: 'Générer le QR Code',
      description:
        'Après la lecture de l\'addition, un QR code unique est généré instantanément et affiché sur l\'écran du serveur.',
      icon: '🔲',
      color: 'from-[#00BFFF] to-[#FFA500]',
    },
    {
      number: '03',
      title: 'Sélectionner les plats',
      description:
        'Les clients scannent le QR code avec leur téléphone et sélectionnent les plats qu\'ils ont consommés. Possibilité de partager des plats.',
      icon: '🍽️',
      color: 'from-[#FFA500] to-[#DEB887]',
    },
    {
      number: '04',
      title: 'Valider et payer',
      description:
        'Le montant est automatiquement réparti. Le serveur reçoit les notifications en temps réel jusqu\'à validation complète.',
      icon: '✅',
      color: 'from-[#DEB887] to-[#40E0D0]',
    },
  ];

  return (
    <section
      id="comment-ca-marche"
      className="py-20 bg-gradient-to-br from-gray-900 via-[#00BFFF] to-[#40E0D0] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/30" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Comment ça{' '}
            <span className="bg-gradient-to-r from-[#FFA500] to-white bg-clip-text text-transparent">
              marche ?
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Un processus simple en 4 étapes pour révolutionner le partage
            d'addition
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 lg:p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 h-full">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.2 + 0.3,
                    type: 'spring',
                    stiffness: 200,
                  }}
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-4xl mb-6 shadow-lg mx-auto`}
                >
                  {step.icon}
                </motion.div>
                
                <div className="text-center mb-4">
                  <span className="text-6xl font-bold text-white/20">
                    {step.number}
                  </span>
                </div>
                
                <h3 className="text-xl lg:text-2xl font-bold text-white mb-4 text-center">
                  {step.title}
                </h3>
                
                <p className="text-white/80 leading-relaxed text-center">
                  {step.description}
                </p>

                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 0.5 }}
                    className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-white/50 to-transparent"
                  >
                    <motion.div
                      animate={{ x: [0, 8, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="w-3 h-3 bg-white rounded-full absolute -top-1 -right-0"
                    />
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-[#00BFFF] rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
          >
            Essayer maintenant
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
