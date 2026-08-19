import { motion } from 'framer-motion';
import { Smartphone, Dumbbell, ActivitySquare } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Smartphone className="w-10 h-10 text-white" />,
      title: "Consultoria Online",
      desc: "Treino prescrito via aplicativo, periodização mensal e suporte para dúvidas e análise de execução via WhatsApp.",
      features: ["Acesso via App", "Análise de Execução", "Evolução Mensal", "Suporte VIP"],
      popular: true
    },
    {
      icon: <Dumbbell className="w-10 h-10 text-white" />,
      title: "Personal Presencial",
      desc: "Acompanhamento 1 a 1 para correção técnica em tempo real. Foco em intensidade máxima e biomecânica.",
      features: ["Treino Presencial", "Correção Técnica", "Intensidade Máxima", "Ajuste Postural"],
      popular: false
    },
    {
      icon: <ActivitySquare className="w-10 h-10 text-white" />,
      title: "Mentoria Postural",
      desc: "Análise detalhada de desvios posturais e encurtamentos. Protocolo específico de mobilidade e fortalecimento.",
      features: ["Análise Postural", "Protocolo Mobilidade", "Prevenção de Lesão", "Foco Terapêutico"],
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
            Metodologia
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
            Escolha o formato ideal para a sua rotina e comece a transformar seu corpo hoje.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                <p className="text-gray-400 mb-8 flex-grow">{service.desc}</p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <a 
                  href="#contato"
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
