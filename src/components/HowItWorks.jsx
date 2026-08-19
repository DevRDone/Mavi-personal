import { motion } from 'framer-motion';

const HowItWorks = () => {
  const steps = [
    {
      num: "01",
      title: "Contato Inicial",
      desc: "Você me chama no WhatsApp e conversamos rapidamente sobre sua realidade atual."
    },
    {
      num: "02",
      title: "Anamnese",
      desc: "Preenchimento de um formulário detalhado sobre histórico, lesões, rotina e objetivos."
    },
    {
      num: "03",
      title: "Planejamento",
      desc: "Desenvolvimento do seu treino 100% customizado e liberação do acesso ao aplicativo."
    },
    {
      num: "04",
      title: "Ação & Evolução",
      desc: "Você começa a treinar. Acompanho sua execução por vídeo e ajustamos a rota mensalmente."
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-dark relative border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase font-display"
          >
            COMO COMEÇAR?
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-white/10 z-0"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-darker border-2 border-primary/30 flex items-center justify-center mb-6 text-3xl font-display font-bold text-white shadow-[0_0_30px_rgba(220,38,38,0.1)] relative">
                {step.num}
                {/* Active indicator dot */}
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rounded-full box-glow"></div>
              </div>
              
              <h4 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">{step.title}</h4>
              <p className="text-gray-400 text-sm max-w-[250px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
