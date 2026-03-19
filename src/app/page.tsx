'use client'

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { quotes, Quote, getRandomQuotes } from '@/lib/quotes';
import { BookOpen, FlaskConical, Sparkles, Trophy, RotateCcw, ChevronRight, Brain, Atom, Lightbulb, Target } from 'lucide-react';

type GameState = 'start' | 'playing' | 'revealed' | 'roundEnd';

interface RoundResult {
  quote: Quote;
  userAnswer: 'filosofo' | 'cientifico';
  isCorrect: boolean;
}

export default function Game() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [currentQuotes, setCurrentQuotes] = useState<Quote[]>([]);
  const [score, setScore] = useState(0);
  const [roundResults, setRoundResults] = useState<RoundResult[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<'filosofo' | 'cientifico' | null>(null);
  const [roundNumber, setRoundNumber] = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentQuote = currentQuotes[currentQuoteIndex];
  const questionsPerRound = 10;

  const startNewRound = useCallback(() => {
    const randomQuotes = getRandomQuotes(questionsPerRound);
    setCurrentQuotes(randomQuotes);
    setCurrentQuoteIndex(0);
    setScore(0);
    setRoundResults([]);
    setGameState('playing');
    setSelectedAnswer(null);
  }, []);

  const handleStartGame = () => {
    setRoundNumber(1);
    setTotalScore(0);
    setTotalQuestions(0);
    startNewRound();
  };

  const handleAnswer = (answer: 'filosofo' | 'cientifico') => {
    if (isAnimating || !currentQuote) return;
    
    setIsAnimating(true);
    setSelectedAnswer(answer);
    
    const isCorrect = answer === currentQuote.type;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      setTotalScore(prev => prev + 1);
    }
    
    setRoundResults(prev => [...prev, {
      quote: currentQuote,
      userAnswer: answer,
      isCorrect
    }]);
    
    setTotalQuestions(prev => prev + 1);
    
    setTimeout(() => {
      setGameState('revealed');
      setIsAnimating(false);
    }, 300);
  };

  const handleNext = () => {
    if (currentQuoteIndex < questionsPerRound - 1) {
      setCurrentQuoteIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setGameState('playing');
    } else {
      setGameState('roundEnd');
      if (score >= 8) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }
  };

  const handleNextRound = () => {
    setRoundNumber(prev => prev + 1);
    startNewRound();
  };

  const progressPercent = ((currentQuoteIndex + 1) / questionsPerRound) * 100;

  // Pantalla de inicio
  if (gameState === 'start') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-amber-200/30 dark:bg-amber-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-rose-200/30 dark:bg-rose-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-orange-200/20 dark:bg-orange-500/10 rounded-full blur-3xl animate-pulse delay-500" />
        </div>
        
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <div className="mb-8 flex justify-center gap-4">
            <div className="p-4 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl shadow-lg shadow-amber-500/30 animate-bounce">
              <BookOpen className="w-12 h-12 text-white" />
            </div>
            <div className="p-4 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl shadow-lg shadow-violet-500/30 animate-bounce delay-150">
              <FlaskConical className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500 dark:from-amber-400 dark:via-orange-400 dark:to-rose-400 bg-clip-text text-transparent">
            Filósofo o Científico
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
            ¿Puedes identificar quién dijo esta cita?
          </p>
          
          <Card className="backdrop-blur-sm bg-white/70 dark:bg-gray-800/70 border-0 shadow-xl mb-8">
            <CardContent className="p-6">
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-amber-500" />
                  <span>10 preguntas por ronda</span>
                </div>
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-violet-500" />
                  <span>330 citas disponibles</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-orange-500" />
                  <span>Aprende mientras juegas</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Button 
            onClick={handleStartGame}
            size="lg"
            className="text-xl px-12 py-6 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-white rounded-full shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <Sparkles className="w-6 h-6 mr-2" />
            Comenzar a Jugar
          </Button>
        </div>
        
        {/* Firma */}
        <div className="relative z-10 mt-8 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Diseñado por <span className="font-medium text-gray-600 dark:text-gray-400">Javier Ruiz Gutiérrez</span>
          </p>
          <a 
            href="https://instagram.com/javiruiz.filosofia" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-amber-500 hover:text-amber-600 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
          >
            @javiruiz.filosofia
          </a>
        </div>
      </div>
    );
  }

  // Pantalla de fin de ronda
  if (gameState === 'roundEnd') {
    const percentage = Math.round((score / questionsPerRound) * 100);
    const isExcellent = percentage >= 80;
    const isGood = percentage >= 60;
    
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-fall"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 2}s`,
                }}
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
              </div>
            ))}
          </div>
        )}
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-amber-200/30 dark:bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-rose-200/30 dark:bg-rose-500/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 w-full max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className={`inline-flex p-4 rounded-full mb-4 ${
              isExcellent ? 'bg-gradient-to-br from-amber-400 to-orange-500' : 
              isGood ? 'bg-gradient-to-br from-green-400 to-emerald-500' : 
              'bg-gradient-to-br from-gray-400 to-gray-500'
            } shadow-lg`}>
              <Trophy className="w-12 h-12 text-white" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800 dark:text-white">
              {isExcellent ? '¡Excelente!' : isGood ? '¡Muy bien!' : '¡Sigue practicando!'}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Ronda {roundNumber} completada
            </p>
          </div>
          
          <Card className="backdrop-blur-sm bg-white/80 dark:bg-gray-800/80 border-0 shadow-xl mb-6">
            <CardContent className="p-6">
              <div className="grid grid-cols-2 gap-6 text-center mb-6">
                <div>
                  <div className="text-5xl font-bold text-green-500 mb-1">{score}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Aciertos</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-red-400 mb-1">{questionsPerRound - score}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Errores</div>
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Porcentaje de aciertos</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400">{percentage}%</span>
                </div>
                <Progress value={percentage} className="h-3" />
              </div>
              
              <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl text-center">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Puntuación total acumulada</div>
                <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                  {totalScore} / {totalQuestions}
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Resumen de respuestas */}
          <Card className="backdrop-blur-sm bg-white/80 dark:bg-gray-800/80 border-0 shadow-xl mb-6 max-h-64 overflow-y-auto">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3 text-gray-800 dark:text-white">Resumen de la ronda</h3>
              <div className="space-y-2">
                {roundResults.map((result, index) => (
                  <div 
                    key={index}
                    className={`flex items-center gap-3 p-2 rounded-lg ${
                      result.isCorrect 
                        ? 'bg-green-50 dark:bg-green-900/20' 
                        : 'bg-red-50 dark:bg-red-900/20'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      result.isCorrect ? 'bg-green-500' : 'bg-red-400'
                    }`}>
                      {result.isCorrect ? '✓' : '✗'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800 dark:text-white truncate">
                        {result.quote.author}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {result.quote.text}
                      </div>
                    </div>
                    <Badge variant="outline" className={
                      result.quote.type === 'filosofo' 
                        ? 'border-amber-500 text-amber-600 dark:text-amber-400' 
                        : 'border-violet-500 text-violet-600 dark:text-violet-400'
                    }>
                      {result.quote.type === 'filosofo' ? 'Filósofo' : 'Científico'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleNextRound}
              size="lg"
              className="text-lg px-8 py-6 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-white rounded-full shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105"
            >
              Siguiente Ronda
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              onClick={() => setGameState('start')}
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 rounded-full"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reiniciar Juego
            </Button>
          </div>
        </div>
        
        {/* Firma */}
        <div className="relative z-10 mt-8 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Diseñado por <span className="font-medium text-gray-600 dark:text-gray-400">Javier Ruiz Gutiérrez</span>
          </p>
          <a 
            href="https://instagram.com/javiruiz.filosofia" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-amber-500 hover:text-amber-600 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
          >
            @javiruiz.filosofia
          </a>
        </div>
      </div>
    );
  }

  // Pantalla de juego
  return (
    <div className="min-h-screen flex flex-col p-4 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="max-w-4xl mx-auto w-full mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="text-sm px-3 py-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              Ronda {roundNumber}
            </Badge>
            <Badge variant="secondary" className="text-sm px-3 py-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <Target className="w-4 h-4 mr-1" />
              {currentQuoteIndex + 1}/{questionsPerRound}
            </Badge>
          </div>
          <div className="flex items-center gap-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span className="font-bold text-gray-800 dark:text-white">{score}</span>
          </div>
        </div>
        <Progress value={progressPercent} className="h-2" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center max-w-4xl mx-auto w-full">
        {currentQuote && (
          <div className="w-full space-y-8">
            {/* Quote Card */}
            <Card className={`backdrop-blur-sm bg-white/80 dark:bg-gray-800/80 border-0 shadow-xl transition-all duration-500 ${
              gameState === 'revealed' 
                ? selectedAnswer === currentQuote.type 
                  ? 'ring-4 ring-green-400 dark:ring-green-500' 
                  : 'ring-4 ring-red-400 dark:ring-red-500'
                : ''
            }`}>
              <CardContent className="p-6 md:p-10">
                <div className="text-center">
                  <div className="mb-6">
                    <span className="text-6xl md:text-8xl text-amber-300 dark:text-amber-600">"</span>
                  </div>
                  <p className="text-xl md:text-3xl font-medium text-gray-800 dark:text-white mb-6 leading-relaxed px-4">
                    {currentQuote.text}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Answer Buttons */}
            {gameState === 'playing' && (
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <Button
                  onClick={() => handleAnswer('filosofo')}
                  disabled={isAnimating}
                  className="group relative h-32 md:h-40 text-lg md:text-xl font-semibold bg-gradient-to-br from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white rounded-2xl shadow-lg shadow-amber-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col items-center gap-2">
                    <BookOpen className="w-8 h-8 md:w-10 md:h-10" />
                    <span>Filósofo</span>
                  </div>
                </Button>
                
                <Button
                  onClick={() => handleAnswer('cientifico')}
                  disabled={isAnimating}
                  className="group relative h-32 md:h-40 text-lg md:text-xl font-semibold bg-gradient-to-br from-violet-400 to-purple-600 hover:from-violet-500 hover:to-purple-700 text-white rounded-2xl shadow-lg shadow-violet-500/30 transition-all duration-300 hover:scale-105 hover:shadow-xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col items-center gap-2">
                    <Atom className="w-8 h-8 md:w-10 md:h-10" />
                    <span>Científico</span>
                  </div>
                </Button>
              </div>
            )}

            {/* Revealed Answer */}
            {gameState === 'revealed' && currentQuote && (
              <div className="space-y-6 animate-in fade-in duration-500">
                {/* Result indicator */}
                <div className={`text-center p-4 rounded-2xl ${
                  selectedAnswer === currentQuote.type 
                    ? 'bg-green-100 dark:bg-green-900/30' 
                    : 'bg-red-100 dark:bg-red-900/30'
                }`}>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {selectedAnswer === currentQuote.type ? (
                      <>
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                        <span className="text-xl font-bold text-green-600 dark:text-green-400">¡Correcto!</span>
                      </>
                    ) : (
                      <>
                        <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">✗</div>
                        <span className="text-xl font-bold text-red-600 dark:text-red-400">Incorrecto</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Author info */}
                <Card className="backdrop-blur-sm bg-white/90 dark:bg-gray-800/90 border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
                      <div className={`p-4 rounded-full ${
                        currentQuote.type === 'filosofo' 
                          ? 'bg-gradient-to-br from-amber-400 to-orange-500' 
                          : 'bg-gradient-to-br from-violet-400 to-purple-600'
                      }`}>
                        {currentQuote.type === 'filosofo' 
                          ? <BookOpen className="w-8 h-8 text-white" />
                          : <Atom className="w-8 h-8 text-white" />
                        }
                      </div>
                      <div className="text-center md:text-left flex-1">
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
                          {currentQuote.author}
                        </h3>
                        <div className="flex flex-wrap justify-center md:justify-start gap-2">
                          <Badge variant="secondary" className={
                            currentQuote.type === 'filosofo' 
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300' 
                              : 'bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300'
                          }>
                            {currentQuote.type === 'filosofo' ? 'Filósofo' : 'Científico'}
                          </Badge>
                          <Badge variant="outline" className="text-gray-600 dark:text-gray-400">
                            {currentQuote.era}
                          </Badge>
                          {currentQuote.deceptive && (
                            <Badge variant="outline" className="border-orange-400 text-orange-500">
                              ¡Difícil!
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                      <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                        {currentQuote.explanation}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Next button */}
                <div className="flex justify-center">
                  <Button
                    onClick={handleNext}
                    size="lg"
                    className="text-lg px-8 py-6 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-white rounded-full shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105"
                  >
                    {currentQuoteIndex < questionsPerRound - 1 ? (
                      <>
                        Siguiente Pregunta
                        <ChevronRight className="w-5 h-5 ml-2" />
                      </>
                    ) : (
                      <>
                        Ver Resultados
                        <Trophy className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      
      {/* Firma */}
      <div className="text-center py-4 mt-auto">
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Diseñado por <span className="font-medium text-gray-600 dark:text-gray-400">Javier Ruiz Gutiérrez</span>
        </p>
        <a 
          href="https://instagram.com/javiruiz.filosofia" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm text-amber-500 hover:text-amber-600 dark:text-amber-400 dark:hover:text-amber-300 transition-colors"
        >
          @javiruiz.filosofia
        </a>
      </div>
    </div>
  );
}
