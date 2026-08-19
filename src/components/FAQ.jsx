import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "Como recebo meu treino?",
      a: "Tudo é feito através de um aplicativo exclusivo. Você terá acesso aos seus treinos com vídeos demonstrativos de todos os exercícios, séries, repetições, intervalos e métodos explicados de forma clara."
    },
    {
      q: "Sou iniciante, a consultoria serve para mim?",
      a: "Sim! O planejamento é feito do zero, respeitando seu nível atual. Os vídeos demonstrativos e meu suporte garantem que você aprenda a execução correta desde o primeiro dia."
    },
    {
      q: "Como funciona o acompanhamento e suporte?",
      a: "Você tem contato direto comigo via WhatsApp. Pode enviar vídeos executando os exercícios para que eu corrija sua técnica, tirar dúvidas sobre o treino e relatar sua evolução."
    },
    {
      q: "Quais são as formas de pagamento?",
      a: "Trabalhamos com Pix, boleto e cartão de crédito (podendo parcelar). Os planos podem ser mensais, trimestrais ou semestrais."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-darker relative border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase font-display"
          >
            DÚVIDAS FREQUENTES
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/10 bg-white/5"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="text-lg font-bold text-white pr-8">{faq.q}</span>
                <ChevronDown 
                  className={`w-6 h-6 text-primary transition-transform duration-300 shrink-0 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-400 border-t border-white/5 mt-2">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
