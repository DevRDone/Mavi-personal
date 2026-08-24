import { motion } from 'framer-motion';
import { Target, Activity, MessageSquare } from 'lucide-react';

const About = () => {
  const pillars = [
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Treino Personalizado",
      desc: "Nada de planilhas genéricas. Seu treino é montado do zero com base na sua biomecânica, rotina e objetivo."
    },
    {
      icon: <Activity className="w-8 h-8 text-primary" />,
      title: "Ajuste de Hábitos",
      desc: "O resultado vem da constância. Te ajudo a construir uma rotina sustentável e equilibrada, sem extremismos ou restrições severas."
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-primary" />,
      title: "Suporte Contínuo",
      desc: "Acompanhamento real. Dúvidas via WhatsApp e análise de vídeos para correção de execução."
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-darker relative overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] rounded-sm overflow-hidden border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-transparent z-10"></div>
              <img 
                src="https://i.ibb.co/k6QvTPWP/mavi-leve.jpg" 
                alt="Personal Trainer Mavi" 
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Design Elements */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 blur-[60px] z-0"></div>
            <div className="absolute top-10 -left-6 w-24 h-full border-l border-t border-primary/30 z-0"></div>
            
            <div className="absolute -right-8 bottom-12 glass-card p-4 z-20 border-l-2 border-primary hidden md:block">
              <p className="text-white font-bold font-display text-xl">CREF</p>
              <p className="text-primary font-mono">123456-G/SP</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary text-sm font-bold tracking-widest mb-2 uppercase">A Profissional</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
              A CIÊNCIA POR TRÁS <br/> DO SEU <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">RESULTADO</span>
            </h3>
            
            <div className="space-y-4 text-gray-400 mb-10 text-lg">
              <p>
                Esqueça treinos fofos e metodologias copiadas. Minha abordagem une biomecânica avançada, 
                fisiologia e execução técnica impecável.
              </p>
              <p>
                O objetivo não é apenas suar, é <strong>gerar estímulo correto</strong> para hipertrofia 
                e emagrecimento definitivo. Comigo, você aprende a treinar de verdade.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              {pillars.map((pillar, index) => (
                <div key={index} className="flex gap-4 p-4 border border-white/5 bg-white/5 rounded-sm hover:border-primary/30 transition-colors group">
                  <div className="shrink-0 p-3 bg-darker rounded-sm border border-white/5 group-hover:border-primary/30 transition-colors">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">{pillar.title}</h4>
                    <p className="text-gray-400 text-sm">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
