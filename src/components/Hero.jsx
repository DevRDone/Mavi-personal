import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';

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

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] mb-6 text-white uppercase tracking-tight"
          >
            NÃO FIQUE PERDIDO(A) NOS TREINOS. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-400 text-glow">
              TREINE COM A ORIENTAÇÃO CERTA.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
          >
            Treinar vai muito além da estética: é sobre conquistar saúde, disposição e mais qualidade de vida. 
            Transforme seu corpo com o método certo e <strong className="text-white font-semibold">viva com máxima qualidade</strong>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="https://wa.me/5585921660448?text=Olá!%20Vim%20pelo%20site%20e%20quero%20iniciar%20minha%20consultoria."
              target="_blank"
              rel="noopener noreferrer"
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
