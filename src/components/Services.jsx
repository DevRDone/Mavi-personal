import { motion } from 'framer-motion';
import { Smartphone, Dumbbell } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Smartphone className="w-10 h-10 text-white" />,
      title: "Consultoria Online",
      desc: "Treino prescrito via aplicativo, periodização mensal e suporte contínuo para dúvidas e análise de execução via WhatsApp.",
      features: [
        "Acesso via App",
        "Análise de Execução",
        "Evolução Mensal"
      ],
      pricing: [
        { label: "Individual", price: "R$ 80" },
        { label: "Em Dupla", price: "R$ 70", sub: "cada" }
      ],
      popular: true
    },
    {
      icon: <Dumbbell className="w-10 h-10 text-white" />,
      title: "Personal Presencial",
      desc: "Acompanhamento 1 a 1 para correção técnica em tempo real, garantindo máxima eficiência e foco em biomecânica.",
      features: [
        "Treino Presencial",
        "Correção Técnica",
        "Intensidade Máxima",
        "Ajuste Postural"
      ],
      pricing: [
        { label: "Hora / Aula", price: "R$ 40" }
      ],
      popular: false
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-dark relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold tracking-widest mb-2 uppercase"
          >
            Metodologia & Investimento
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            COMO VAMOS TRABALHAR
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg"
          >
            Escolha o formato ideal para os seus objetivos e comece sua transformação hoje mesmo.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`relative group bg-darker border transition-all duration-500 overflow-hidden flex flex-col ${
                service.popular ? 'border-primary shadow-[0_0_30px_rgba(220,38,38,0.15)]' : 'border-white/10 hover:border-white/30'
              }`}
            >
              {service.popular && (
                <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 uppercase tracking-wider z-20">
                  Mais Escolhido
                </div>
              )}
              
              {/* Hover background effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="p-8 flex-grow flex flex-col relative z-10">
                <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-primary/50 group-hover:bg-primary/20 transition-all duration-500">
                  {service.icon}
                </div>
                
                <h4 className="text-2xl font-bold text-white mb-4 uppercase font-display tracking-wide">{service.title}</h4>
                <p className="text-gray-400 mb-8 min-h-[48px]">{service.desc}</p>

                {/* Features & Pricing Box side by side */}
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-8 flex-grow">
                  {/* Feature list */}
                  <ul className="space-y-3 flex-grow">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Red Box with Price details */}
                  <div className="w-full sm:w-auto bg-darker/90 border-2 border-primary/80 p-3.5 rounded-sm flex flex-col justify-center shrink-0 min-w-[140px] shadow-[0_0_15px_rgba(220,38,38,0.25)] relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/10 pointer-events-none"></div>
                    {service.pricing.map((item, pIdx) => (
                      <div key={pIdx} className={pIdx > 0 ? "border-t border-primary/30 pt-2 mt-2" : ""}>
                        <span className="text-gray-400 block text-[10px] uppercase font-bold tracking-wider">{item.label}</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-primary font-bold text-lg font-display">{item.price}</span>
                          {item.sub && <span className="text-gray-400 text-[10px] font-medium">{item.sub}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <a 
                  href={`https://wa.me/5585921660448?text=Olá!%20Vim%20pelo%20site%20e%20tenho%20interesse%20no%20plano%20${encodeURIComponent(service.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center w-full py-4 uppercase font-bold tracking-wider text-sm transition-all ${
                    service.popular 
                      ? 'bg-primary text-white hover:bg-primary-hover box-glow hover:box-glow-hover' 
                      : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  Quero Este Plano
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
