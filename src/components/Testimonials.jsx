import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Mariana Silva",
      result: "-12kg em 4 meses",
      text: "Eu achava que não tinha tempo. A Mavi me mostrou que com o treino certo, 45 minutos são suficientes. Minha relação com o espelho mudou completamente.",
      image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "Camila Costa",
      result: "Definição Muscular",
      text: "Sempre treinei fofo e não via resultados. Quando comecei a consultoria, aprendi a treinar de verdade. Hoje tenho músculos que nem sabia que existiam.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "Juliana Mendes",
      result: "Foco em Glúteos",
      text: "A correção técnica por vídeo foi um divisor de águas. Parei de sentir dor na lombar e comecei a sentir o músculo alvo. Melhor investimento.",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?q=80&w=150&auto=format&fit=crop"
    }
  ];

  return (
    <section id="resultados" className="py-24 bg-darker relative border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold tracking-widest mb-2 uppercase"
          >
            Prova Social
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase font-display"
          >
            RESULTADOS REAIS
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 relative group hover:border-primary/50 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-white/10 group-hover:text-primary/20 transition-colors" />
              
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={test.image} 
                  alt={test.name} 
                  className="w-14 h-14 rounded-full object-cover grayscale border-2 border-transparent group-hover:border-primary transition-all"
                />
                <div>
                  <h4 className="text-white font-bold">{test.name}</h4>
                  <span className="text-primary text-xs font-bold uppercase tracking-wider">{test.result}</span>
                </div>
              </div>
              
              <p className="text-gray-400 italic text-sm leading-relaxed">
                "{test.text}"
              </p>
            </motion.div>
          ))}
        </div>
        
        {/* Transformações Before/After mock */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-2"
        >
          {[1,2,3,4].map((item) => (
            <div key={item} className="aspect-square bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 flex items-center justify-center bg-darker/80 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <span className="text-white font-bold uppercase tracking-widest text-sm">Ver Evolução</span>
              </div>
              {/* Using abstract/fitness placeholder for before/after */}
              <img 
                src={`https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400&auto=format&fit=crop&sig=${item}`} 
                alt="Transformação" 
                className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;
