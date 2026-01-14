"use client";

import { useState, useEffect } from "react";
import { categories, type Category, type Tone, type Message } from "@/lib/messages";
import { Check, Copy, ArrowLeft, ChevronRight } from "lucide-react";

type Screen = "onboarding" | "categories" | "tones" | "messages";

export default function FechaZap() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("onboarding");
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedTone, setSelectedTone] = useState<Tone | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Verificar se já completou onboarding
  useEffect(() => {
    const completed = localStorage.getItem("fechazap_onboarding_completed");
    if (completed === "true") {
      setCurrentScreen("categories");
    }
  }, []);

  const completeOnboarding = () => {
    localStorage.setItem("fechazap_onboarding_completed", "true");
    setCurrentScreen("categories");
  };

  const copyMessage = async (message: Message) => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopiedId(message.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Erro ao copiar:", err);
    }
  };

  const resetToCategories = () => {
    setSelectedCategory(null);
    setSelectedTone(null);
    setCurrentScreen("categories");
  };

  // ONBOARDING
  if (currentScreen === "onboarding") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          {/* Step 1 */}
          {onboardingStep === 1 && (
            <div className="max-w-md w-full text-center space-y-6 animate-in fade-in duration-500">
              <div className="text-6xl mb-4">💬</div>
              <h1 className="text-3xl font-bold text-gray-900">
                Venda mais pelo WhatsApp
              </h1>
              <p className="text-lg text-gray-600">
                Use mensagens prontas e estratégicas para fechar vendas com mais confiança.
              </p>
              <button
                onClick={() => setOnboardingStep(2)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Começar agora
              </button>
            </div>
          )}

          {/* Step 2 */}
          {onboardingStep === 2 && (
            <div className="max-w-md w-full text-center space-y-6 animate-in fade-in duration-500">
              <div className="text-6xl mb-4">😰</div>
              <h1 className="text-3xl font-bold text-gray-900">
                Você perde vendas por isso?
              </h1>
              <div className="space-y-3 text-left bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">✗</span>
                  <span className="text-gray-700">Cliente some</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">✗</span>
                  <span className="text-gray-700">Você trava na resposta</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-500 text-xl">✗</span>
                  <span className="text-gray-700">A conversa não avança</span>
                </div>
              </div>
              <p className="text-gray-600 font-medium">
                O FechaZap resolve isso com mensagens inteligentes.
              </p>
              <button
                onClick={() => setOnboardingStep(3)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Continuar
              </button>
            </div>
          )}

          {/* Step 3 */}
          {onboardingStep === 3 && (
            <div className="max-w-md w-full text-center space-y-6 animate-in fade-in duration-500">
              <div className="text-6xl mb-4">🎯</div>
              <h1 className="text-3xl font-bold text-gray-900">
                A mensagem certa, no momento certo
              </h1>
              <p className="text-lg text-gray-600">
                Escolha a situação, copie a mensagem e envie no WhatsApp.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm font-medium text-gray-700 bg-white p-6 rounded-2xl shadow-lg">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg">Situação</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg">Tom</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg">Copiar</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-lg">Enviar</span>
              </div>
              <button
                onClick={() => setOnboardingStep(4)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Ver como funciona
              </button>
            </div>
          )}

          {/* Step 4 */}
          {onboardingStep === 4 && (
            <div className="max-w-md w-full text-center space-y-6 animate-in fade-in duration-500">
              <div className="text-6xl mb-4">⚡</div>
              <h1 className="text-3xl font-bold text-gray-900">
                Como usar em 10 segundos
              </h1>
              <div className="space-y-3 text-left bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-start gap-3">
                  <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                  <span className="text-gray-700 pt-1">Escolha a situação</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                  <span className="text-gray-700 pt-1">Escolha o tom</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                  <span className="text-gray-700 pt-1">Copie a mensagem</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">4</span>
                  <span className="text-gray-700 pt-1">Cole no WhatsApp</span>
                </div>
              </div>
              <p className="text-green-700 font-semibold">
                Uma única venda já paga o app.
              </p>
              <button
                onClick={() => setOnboardingStep(5)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Quero testar agora
              </button>
            </div>
          )}

          {/* Step 5 */}
          {onboardingStep === 5 && (
            <div className="max-w-md w-full text-center space-y-6 animate-in fade-in duration-500">
              <div className="text-6xl mb-4">✨</div>
              <h1 className="text-3xl font-bold text-gray-900">
                Personalização inteligente
              </h1>
              <p className="text-lg text-gray-600">
                Use campos automáticos como <span className="font-mono bg-gray-100 px-2 py-1 rounded text-sm">{"{{nome}}"}</span>, <span className="font-mono bg-gray-100 px-2 py-1 rounded text-sm">{"{{produto}}"}</span> e <span className="font-mono bg-gray-100 px-2 py-1 rounded text-sm">{"{{preco}}"}</span> para personalizar rápido.
              </p>
              <div className="bg-white p-6 rounded-2xl shadow-lg text-left">
                <p className="text-gray-700 leading-relaxed">
                  Olá <span className="font-semibold text-green-600">{"{{nome}}"}</span>, posso confirmar o <span className="font-semibold text-blue-600">{"{{produto}}"}</span> pelo valor de <span className="font-semibold text-purple-600">{"{{preco}}"}</span>?
                </p>
              </div>
              <button
                onClick={() => setOnboardingStep(6)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Entendi
              </button>
            </div>
          )}

          {/* Step 6 */}
          {onboardingStep === 6 && (
            <div className="max-w-md w-full text-center space-y-6 animate-in fade-in duration-500">
              <div className="text-6xl mb-4">🚀</div>
              <h1 className="text-3xl font-bold text-gray-900">
                Funciona para qualquer nicho
              </h1>
              <p className="text-lg text-gray-600">
                Serviços, lojas, autônomos, negócios locais ou online.
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white p-4 rounded-xl shadow">
                  <div className="text-2xl mb-2">🏪</div>
                  <div className="font-medium text-gray-700">Lojas</div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow">
                  <div className="text-2xl mb-2">💼</div>
                  <div className="font-medium text-gray-700">Serviços</div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow">
                  <div className="text-2xl mb-2">👤</div>
                  <div className="font-medium text-gray-700">Autônomos</div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow">
                  <div className="text-2xl mb-2">🌐</div>
                  <div className="font-medium text-gray-700">Online</div>
                </div>
              </div>
              <button
                onClick={completeOnboarding}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Acessar mensagens
              </button>
            </div>
          )}
        </div>

        {/* Progress indicator */}
        <div className="pb-8 px-6">
          <div className="flex gap-2 justify-center">
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <div
                key={step}
                className={`h-2 rounded-full transition-all duration-300 ${
                  step === onboardingStep
                    ? "w-8 bg-green-600"
                    : step < onboardingStep
                    ? "w-2 bg-green-400"
                    : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // CATEGORIES SCREEN
  if (currentScreen === "categories") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 pb-6">
        <div className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-6 py-6">
            <h1 className="text-2xl font-bold text-gray-900">FechaZap</h1>
            <p className="text-gray-600 mt-1">Escolha a situação</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-6 space-y-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentScreen("tones");
              }}
              className="w-full bg-white hover:bg-gray-50 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-4 text-left group"
            >
              <div className="text-3xl">{category.icon}</div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                  {category.name}
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  // TONES SCREEN
  if (currentScreen === "tones" && selectedCategory) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 pb-6">
        <div className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-6 py-6">
            <button
              onClick={resetToCategories}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </button>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <span>{selectedCategory.icon}</span>
              <span>{selectedCategory.name}</span>
            </h1>
            <p className="text-gray-600 mt-1">Escolha o tom</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-6 space-y-3">
          {selectedCategory.tones.map((tone) => (
            <button
              key={tone.id}
              onClick={() => {
                setSelectedTone(tone);
                setCurrentScreen("messages");
              }}
              className="w-full bg-white hover:bg-gray-50 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-4 text-left group"
            >
              <div className="flex-1">
                <div className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors text-lg">
                  {tone.name}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {tone.messages.length} mensagens disponíveis
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  // MESSAGES SCREEN
  if (currentScreen === "messages" && selectedCategory && selectedTone) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 pb-6">
        <div className="bg-white shadow-sm sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-6 py-6">
            <button
              onClick={() => {
                setSelectedTone(null);
                setCurrentScreen("tones");
              }}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </button>
            <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <span>{selectedCategory.icon}</span>
              <span>{selectedCategory.name}</span>
              <span className="text-gray-400">•</span>
              <span className="text-green-600">{selectedTone.name}</span>
            </h1>
            <p className="text-gray-600 mt-1">Toque para copiar</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-6 space-y-3">
          {selectedTone.messages.map((message) => (
            <div
              key={message.id}
              className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200"
            >
              <p className="text-gray-700 leading-relaxed mb-4">{message.text}</p>
              <button
                onClick={() => copyMessage(message)}
                className={`w-full font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ${
                  copiedId === message.id
                    ? "bg-green-100 text-green-700"
                    : "bg-green-600 hover:bg-green-700 text-white"
                }`}
              >
                {copiedId === message.id ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5" />
                    <span>COPIAR MENSAGEM</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Info sobre campos dinâmicos */}
        <div className="max-w-2xl mx-auto px-6 py-4">
          <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
            <p className="text-sm text-blue-900 font-medium mb-2">💡 Dica:</p>
            <p className="text-sm text-blue-800">
              Substitua <span className="font-mono bg-blue-100 px-1 rounded">{"{{nome}}"}</span>, <span className="font-mono bg-blue-100 px-1 rounded">{"{{produto}}"}</span> e <span className="font-mono bg-blue-100 px-1 rounded">{"{{preco}}"}</span> pelos dados reais antes de enviar.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
