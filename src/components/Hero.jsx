import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-darker via-darker/90 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-darker via-transparent to-darker/50 z-10" />
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] 
          bg-cover bg-center bg-no-repeat opacity-40 grayscale mix-blend-overlay"
        />
        {/* Glow effect */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen z-0" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="bg-primary/10 text-primary border border-primary/30 px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <Star className="w-3 h-3 fill-primary" />
              Consultoria de Alta Performance
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 text-white"
          >
            NÃO TREINE PARA CANSAR. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-400 text-glow">
              TREINE PARA MUDAR.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed"
          >
            Construa um físico estético, funcional e forte com um método livre de invenções. 
            Consultoria online e acompanhamento presencial para quem busca resultados definitivos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contato"
              className="flex items-center justify-center gap-3 bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-sm font-bold text-lg transition-all box-glow hover:box-glow-hover uppercase tracking-wider group"
            >
              <span>Iniciar Consulta Online</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="#servicos"
              className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-sm font-bold text-lg transition-all uppercase tracking-wider"
            >
              Conhecer Planos
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-16 flex flex-col sm:flex-row gap-8 items-start sm:items-center border-t border-white/10 pt-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-4">
                <img className="w-12 h-12 rounded-full border-2 border-darker grayscale" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="Aluno" />
                <img className="w-12 h-12 rounded-full border-2 border-darker grayscale" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" alt="Aluno" />
                <img className="w-12 h-12 rounded-full border-2 border-darker grayscale" src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=100&auto=format&fit=crop" alt="Aluno" />
                <div className="w-12 h-12 rounded-full border-2 border-darker bg-primary flex items-center justify-center text-white font-bold text-sm">
                  +150
                </div>
              </div>
              <div className="text-sm">
                <p className="text-white font-bold">Alunas transformadas</p>
                <p className="text-gray-400">Junte-se ao time</p>
              </div>
            </div>
            
            <div className="hidden sm:block w-px h-12 bg-white/10"></div>
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <div className="text-sm">
                <p className="text-white font-bold">100% Individualizado</p>
                <p className="text-gray-400">Treino & Acompanhamento</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
