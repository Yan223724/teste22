"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Compass, BookOpen, Target, Heart, Calendar, 
  Award, Flower, Music, MessageSquare, User, 
  Settings, HelpCircle, Bell, Sun, CheckCircle2, Play, Pause
} from "lucide-react";

export default function PlataformaPremium() {
  const [abaAtiva, setAbaAtiva] = useState("Início");
  const [musicaTocando, setMusicaTocando] = useState(false);
  const [humorSelecionado, setHumorSelecionado] = useState("");

  // Lista do Menu Lateral
  const menuItens = [
    { id: "Início", icon: Compass, label: "🏠 Início" },
    { id: "Capítulos", icon: BookOpen, label: "📚 Capítulos" },
    { id: "Desafios", icon: Target, label: "🎯 Desafios" },
    { id: "Diário", icon: Heart, label: "📖 Diário" },
    { id: "Planner", icon: Calendar, label: "📅 Planner" },
    { id: "Conquistas", icon: Award, label: "🏆 Conquistas" },
    { id: "Jardim", icon: Flower, label: "🌸 Jardim" },
    { id: "Sons", icon: Music, label: "🎵 Sons Relaxantes" },
    { id: "Mensagens", icon: MessageSquare, label: "💬 Mensagens" },
    { id: "Perfil", icon: User, label: "👤 Perfil" },
    { id: "Configurações", icon: Settings, label: "⚙ Configurações" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDE2F3] via-[#EAD7FF] to-[#F8F8FA] text-[#2F2F2F] font-sans flex overflow-hidden relative selection:bg-[#C8B6FF]/30">
      
      {/* ELEMENTOS DE FUNDO EM AQUARELA (FLUTUANTES) */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#FDE2F3] rounded-full blur-[120px] opacity-60 pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#C8B6FF] rounded-full blur-[140px] opacity-40 pointer-events-none" />
      
      {/* 1. MENU LATERAL PREMIUM */}
      <aside className="w-64 bg-white/30 backdrop-blur-xl border-r border-white/40 p-6 flex flex-col justify-between hidden lg:flex z-10">
        <div className="space-y-8">
          {/* Logo Brand */}
          <div className="flex items-center gap-3 px-2">
            <span className="text-2xl animate-bounce">🌸</span>
            <h1 className="font-serif font-bold text-xl tracking-wide text-purple-950">Mais Forte</h1>
          </div>
          
          {/* Navegação */}
          <nav className="space-y-1">
            {menuItens.map((item) => (
              <button
                key={item.id}
                onClick={() => setAbaAtiva(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-[20px] transition-all duration-300 text-left text-sm font-medium ${
                  abaAtiva === item.id 
                    ? "bg-white/60 text-purple-950 font-bold shadow-sm border border-white/50" 
                    : "hover:bg-white/20 text-gray-600 hover:text-purple-900"
                }`}
              >
                <item.icon className={`w-4 h-4 ${abaAtiva === item.id ? "text-[#C8B6FF]" : "opacity-70"}`} />
                {item.label.split(" ")[1] || item.label}
              </button>
            ))}
          </nav>
        </div>
        
        {/* Botão de Ajuda */}
        <button className="w-full py-3 bg-[#EAD7FF]/40 hover:bg-[#EAD7FF]/60 text-purple-950 rounded-[20px] border border-white/40 text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm">
          <HelpCircle className="w-4 h-4" /> Centro de Acolhimento 💬
        </button>
      </aside>

      {/* CONTEÚDO DA PLATAFORMA */}
      <main className="flex-1 h-screen overflow-y-auto p-4 md:p-8 lg:p-10 z-10 flex flex-col gap-8">
        
        {/* 2. TOPO (HEADER) */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white/40 backdrop-blur-md p-4 px-6 rounded-[24px] border border-white/40 shadow-sm gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-purple-950 flex items-center gap-2">
              🌸 Bom dia, Damarys!
            </h2>
            <p className="text-xs text-gray-600 font-medium mt-0.5">Hoje é um ótimo dia para aprender algo novo no seu próprio tempo.</p>
          </div>
          
          <div className="flex items-center justify-between w-full sm:w-auto gap-4">
            {/* Player de Música Minimalista */}
            <button 
              onClick={() => setMusicaTocando(!musicaTocando)}
              className="flex items-center gap-2 bg-white/60 hover:bg-white/90 border border-white px-4 py-2 rounded-full text-xs font-semibold shadow-sm transition-all text-purple-950"
            >
              {musicaTocando ? <Pause className="w-3.5 h-3.5 text-purple-600 animate-spin" /> : <Play className="w-3.5 h-3.5 text-purple-600" />}
              <span>{musicaTocando ? "Tocando Lo-fi..." : "Ouvir Sons Relaxantes"}</span>
            </button>
            
            <div className="flex items-center gap-3">
              <button className="p-2 bg-white/60 rounded-full hover:bg-white border border-white transition shadow-sm relative">
                <Bell className="w-4 h-4 text-gray-700" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#FFD86B] rounded-full" />
              </button>
              <button className="p-2 bg-white/60 rounded-full hover:bg-white border border-white transition shadow-sm">
                <Sun className="w-4 h-4 text-gray-700" />
              </button>
              <div className="w-10 h-10 bg-gradient-to-tr from-[#C8B6FF] to-[#FDE2F3] rounded-full flex items-center justify-center border-2 border-white shadow-md cursor-pointer hover:scale-105 transition-all">
                <span className="text-xs font-bold text-purple-9ba">D</span>
              </div>
            </div>
          </div>
        </header>

        {/* NAVEGAÇÃO ENTRE ABAS DINÂMICAS */}
        <AnimatePresence mode="wait">
          {abaAtiva === "Início" && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              {/* 3. BANNER PRINCIPAL (HERO) */}
              <section className="relative overflow-hidden bg-gradient-to-r from-[#C8B6FF]/40 via-[#EAD7FF]/60 to-[#FDE2F3]/70 rounded-[24px] p-8 md:p-12 shadow-sm border border-white/40 flex flex-col lg:flex-row items-center justify-between gap-6 min-h-[320px]">
                {/* Brilhos decorativos */}
                <div className="absolute top-10 right-20 text-xl opacity-40 animate-pulse">✨</div>
                <div className="absolute bottom-10 left-10 text-lg opacity-40 animate-ping">🦋</div>
                
                <div className="max-w-xl space-y-4 z-10 text-center lg:text-left">
                  <h2 className="font-serif text-3xl md:text-5xl text-purple-950 font-bold leading-tight">
                    Você é mais forte do que imagina
                  </h2>
                  <p className="text-sm md:text-base text-purple-900/80 font-medium">
                    Mesmo quando a rotina em casa e na escola parece difícil, você continua crescendo e florescendo. Estamos aqui com você.
                  </p>
                  <button 
                    onClick={() => setAbaAtiva("Capítulos")}
                    className="px-6 py-3 bg-white text-purple-950 border border-white font-semibold rounded-[18px] shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-[1.02] inline-flex items-center gap-2"
                  >
                    Continuar minha jornada 🌸
                  </button>
                </div>
                
                {/* Ilustração Representativa (Estilo Clean Mac App) */}
                <div className="w-48 h-48 md:w-60 md:h-60 bg-white/40 rounded-full backdrop-blur-md border border-white shadow-inner flex items-center justify-center text-7xl select-none animate-float relative">
                  🌅
                  <span className="absolute bottom-4 right-4 text-3xl">🎒</span>
                </div>
              </section>

              {/* 4. DASHBOARD - CARTÕES PREMIUM */}
              <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Cartão 1: Desafio Diário */}
                <div className="bg-white/40 backdrop-blur-md p-6 rounded-[24px] border border-white/50 shadow-sm flex flex-col justify-between gap-4 group hover:bg-white/60 transition-all duration-300">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-[#FFD86B]/40 rounded-2xl flex items-center justify-center text-xl">🎯</div>
                    <h3 className="font-semibold text-purple-950 text-sm">Desafio do Dia</h3>
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-2 text-xs text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-[#D9F7BE] fill-green-600" />
                        <span className="line-through opacity-50">Organizar a mochila</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-purple-950 font-medium">
                        <div className="w-4 h-4 rounded-full border-2 border-[#C8B6FF]" />
                        <span>Ler por 10 minutos hoje</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setAbaAtiva("Desafios")} className="text-[11px] font-bold text-[#C8B6FF] hover:underline text-left">Ver todos os desafios →</button>
                </div>

                {/* Cartão 2: Continuar Leitura */}
                <div className="bg-white/40 backdrop-blur-md p-6 rounded-[24px] border border-white/50 shadow-sm flex flex-col justify-between gap-4 group hover:bg-white/60 transition-all duration-300">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-[#C8B6FF]/30 rounded-2xl flex items-center justify-center text-xl">📚</div>
                    <h3 className="font-semibold text-purple-950 text-sm">Continuar Leitura</h3>
                    <p className="text-xs text-gray-600 font-medium line-clamp-2">Capítulo 4: Como organizar os estudos cuidando dos seus irmãos</p>
                    <div className="w-full bg-gray-200/40 h-2 rounded-full overflow-hidden mt-2">
                      <div className="bg-[#C8B6FF] h-full w-[65%] rounded-full" />
                    </div>
                  </div>
                  <span className="text-[10px] text-gray-500 block text-right font-semibold">65% concluído</span>
                </div>

                {/* Cartão 3: Mensagem do Dia */}
                <div className="bg-white/40 backdrop-blur-md p-6 rounded-[24px] border border-white/50 shadow-sm flex flex-col justify-between gap-3 group hover:bg-white/60 transition-all duration-300">
                  <div className="w-10 h-10 bg-[#FDE2F3] rounded-2xl flex items-center justify-center text-xl">❤️</div>
                  <blockquote className="italic text-xs text-purple-950 font-medium leading-relaxed">
                    "Pequenos passos mudam vidas inteiras, Damarys. Seu esforço vale a pena."
                  </blockquote>
                  <span className="text-[10px] text-purple-400 font-semibold">Com carinho, Plataforma 🌸</span>
                </div>

                {/* Cartão 4: Seu Progresso */}
                <div className="bg-white/40 backdrop-blur-md p-6 rounded-[24px] border border-white/50 shadow-sm flex flex-col justify-between gap-4 group hover:bg-white/60 transition-all duration-300">
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 bg-[#D9F7BE]/60 rounded-2xl flex items-center justify-center text-xl">🌿</div>
                    <span className="text-[10px] font-bold text-green-700 bg-[#D9F7BE] px-2.5 py-0.5 rounded-full">Jardim Nível 2</span>
                  </div>
                  <div>
                    <p className="text-3xl font-serif font-bold text-purple-950">4 Dias</p>
                    <p className="text-xs text-gray-500 font-medium">Seguidos cuidando de você</p>
                  </div>
                  <button onClick={() => setAbaAtiva("Jardim")} className="text-[11px] font-bold text-purple-900 hover:underline text-left">Ver minhas flores ↗</button>
                </div>

              </section>
            </motion.div>
          )}

          {abaAtiva === "Diário" && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="bg-white/40 backdrop-blur-md p-6 md:p-8 rounded-[24px] border border-white/50 shadow-sm space-y-6 max-w-3xl mx-auto w-full"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-xl font-bold text-purple-950">Meu Espaço Secreto 📖</h3>
                  <p className="text-xs text-gray-500">Tudo o que você escrever aqui é salvo automaticamente e guardado a sete chaves.</p>
                </div>
                <span className="text-xs text-gray-400 bg-white/60 px-3 py-1 rounded-full border border-white">Salvo agora mesmo</span>
              </div>

              {/* Rastreador de Humor */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-purple-950">Como você está se sentindo hoje, Damarys?</label>
                <div className="flex gap-3">
                  {["🌸 Radiante", "☁️ Cansada", "✨ Inspirada", "🌱 Calma", "🌧️ Sobrecarregada"].map((humor) => (
                    <button 
                      key={humor}
                      onClick={() => setHumorSelecionado(humor)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                        humorSelecionado === humor ? "bg-purple-950 text-white border-purple-950" : "bg-white/50 border-white/80 hover:bg-white text-gray-700"
                      }`}
                    >
                      {humor}
                    </button>
                  ))}
                </div>
              </div>

              <textarea 
                placeholder="Querida Damarys, como foi o seu dia? Escreva sobre seus estudos, seus irmãos, suas conquistas ou apenas desabafe..."
                className="w-full h-64 bg-white/50 rounded-2xl p-4 text-sm border border-white/60 focus:outline-none focus:ring-2 focus:ring-[#C8B6FF]/50 text-purple-950 placeholder-gray-400 resize-none font-sans"
              />
              
              <div className="flex justify-between items-center">
                <button className="text-xs font-bold text-purple-700 hover:underline">+ Adicionar foto do dia</button>
                <button className="px-5 py-2.5 bg-gradient-to-r from-[#C8B6FF] to-[#EAD7FF] text-purple-950 font-bold text-xs rounded-xl shadow-sm hover:shadow-md transition-all">
                  Guardar Recordação ✨
                </button>
              </div>
            </motion.div>
          )}

          {abaAtiva !== "Início" && abaAtiva !== "Diário" && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center py-20 bg-white/20 rounded-[24px] border border-dashed border-white/60"
            >
              <span className="text-4xl block mb-2">🌸</span>
              <h3 className="font-serif text-lg font-bold text-purple-950">Seção {abaAtiva}</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">Esta área está sendo polida com todo carinho para oferecer a melhor experiência para a Damarys.</p>
              <button onClick={() => setAbaAtiva("Início")} className="mt-4 text-xs font-bold text-purple-700 hover:underline">Voltar para o início</button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {/* CSS EM LINHA ADICIONAL PARA EFEITOS ESPECIAIS */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}