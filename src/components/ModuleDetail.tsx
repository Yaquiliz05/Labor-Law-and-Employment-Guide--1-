import { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle, XCircle } from 'lucide-react';
import { moduleContent } from '../data/moduleContent';

interface ModuleDetailProps {
  moduleId: number;
  onBack: () => void;
  onProgressUpdate: (moduleId: number, percentage: number) => void;
  currentProgress: number;
}

export function ModuleDetail({
  moduleId,
  onBack,
  onProgressUpdate,
  currentProgress,
}: ModuleDetailProps) {
  const module = moduleContent.find((m) => m.id === moduleId);
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  if (!module) return null;

  const toggleTopic = (topicId: string) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(topicId)) {
      newExpanded.delete(topicId);
    } else {
      newExpanded.add(topicId);
    }
    setExpandedTopics(newExpanded);
    
    // Update progress based on viewed topics
    const progress = Math.min(100, Math.round((newExpanded.size / module.subTopics.length) * 70));
    if (progress > currentProgress) {
      onProgressUpdate(moduleId, progress);
    }
  };

  const handleQuizAnswer = (questionId: number, answerIndex: number) => {
    setQuizAnswers({ ...quizAnswers, [questionId]: answerIndex });
  };

  const handleQuizSubmit = () => {
    let correct = 0;
    module.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    setQuizScore(correct);
    setQuizSubmitted(true);

    // Update progress to 100% if quiz passed
    const score = (correct / module.quiz.length) * 100;
    if (score >= 70) {
      onProgressUpdate(moduleId, 100);
    }
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-4 border border-cyan-500/50 px-4 py-2 rounded-lg hover:bg-cyan-500/10 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver a Módulos
        </button>
        <div className="bg-gradient-to-r from-black via-gray-900 to-black border-2 border-cyan-400 text-cyan-400 rounded-2xl p-8 neon-glow">
          <h2 className="mb-4 neon-text">{module.title}</h2>
          <p className="text-cyan-300 mb-4">{module.introduction}</p>
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-gray-900 border border-cyan-500/30 rounded-full h-3 overflow-hidden">
              <div
                className="bg-cyan-500 h-full transition-all duration-500 shadow-lg shadow-cyan-500/50"
                style={{ width: `${currentProgress}%` }}
              />
            </div>
            <span>{currentProgress}%</span>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="bg-black/80 backdrop-blur-sm rounded-xl border-2 border-cyan-500/50 mb-6">
        <div className="flex border-b border-cyan-500/30">
          <button
            onClick={() => setShowQuiz(false)}
            className={`flex-1 py-4 px-6 transition-all ${
              !showQuiz
                ? 'bg-cyan-500/20 text-cyan-400 border-b-2 border-cyan-400'
                : 'text-cyan-300/70 hover:bg-cyan-500/10'
            }`}
          >
            <BookOpen className="w-5 h-5 inline mr-2" />
            Contenido
          </button>
          <button
            onClick={() => setShowQuiz(true)}
            className={`flex-1 py-4 px-6 transition-all ${
              showQuiz
                ? 'bg-cyan-500/20 text-cyan-400 border-b-2 border-cyan-400'
                : 'text-cyan-300/70 hover:bg-cyan-500/10'
            }`}
          >
            <CheckCircle className="w-5 h-5 inline mr-2" />
            Evaluación
          </button>
        </div>

        {/* Content Section */}
        {!showQuiz && (
          <div className="p-6">
            <div className="space-y-4">
              {module.subTopics.map((topic) => {
                const isExpanded = expandedTopics.has(topic.id);
                return (
                  <div
                    key={topic.id}
                    className="border-2 border-cyan-500/30 rounded-lg overflow-hidden bg-black/50"
                  >
                    <button
                      onClick={() => toggleTopic(topic.id)}
                      className="w-full text-left p-4 bg-gray-900/50 hover:bg-cyan-500/10 transition-all flex justify-between items-center"
                    >
                      <span className="text-cyan-400">{topic.title}</span>
                      <span className="text-2xl text-cyan-400">
                        {isExpanded ? '−' : '+'}
                      </span>
                    </button>
                    {isExpanded && (
                      <div className="p-6 bg-black/30">
                        <p className="text-cyan-300/90 leading-relaxed whitespace-pre-line">
                          {topic.content}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Resources */}
            <div className="mt-8 bg-cyan-500/10 border-2 border-cyan-500/30 rounded-lg p-6">
              <h3 className="mb-4 text-cyan-400">Recursos Adicionales</h3>
              <ul className="space-y-2">
                {module.resources.map((resource, index) => (
                  <li key={index} className="flex items-start gap-2 text-cyan-300/80">
                    <span className="text-cyan-400 mt-1">📚</span>
                    {resource}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Quiz Section */}
        {showQuiz && (
          <div className="p-6">
            {!quizSubmitted ? (
              <div className="space-y-6">
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 mb-6">
                  <p className="text-cyan-300">
                    Responde las {module.quiz.length} preguntas para evaluar tu comprensión del
                    módulo. Necesitas al menos 70% para aprobar.
                  </p>
                </div>

                {module.quiz.map((question, qIndex) => (
                  <div key={question.id} className="bg-black/50 border-2 border-cyan-500/30 rounded-lg p-6">
                    <p className="text-cyan-400 mb-4">
                      {qIndex + 1}. {question.question}
                    </p>
                    <div className="space-y-2">
                      {question.options.map((option, oIndex) => (
                        <label
                          key={oIndex}
                          className="flex items-center gap-3 p-3 border-2 border-cyan-500/20 rounded-lg hover:bg-cyan-500/10 cursor-pointer hover:border-cyan-400/50 transition-all"
                        >
                          <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={oIndex}
                            checked={quizAnswers[question.id] === oIndex}
                            onChange={() => handleQuizAnswer(question.id, oIndex)}
                            className="w-4 h-4 accent-cyan-500"
                          />
                          <span className="text-cyan-300/90">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}

                <button
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(quizAnswers).length !== module.quiz.length}
                  className="w-full bg-cyan-500 text-black py-3 rounded-lg hover:bg-cyan-400 transition-all disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed border-2 border-cyan-400 neon-glow disabled:border-gray-600"
                >
                  Enviar Respuestas
                </button>
              </div>
            ) : (
              <div>
                {/* Quiz Results */}
                <div
                  className={`rounded-lg p-6 mb-6 border-2 ${
                    (quizScore / module.quiz.length) * 100 >= 70
                      ? 'bg-green-500/10 border-green-400'
                      : 'bg-red-500/10 border-red-400'
                  }`}
                >
                  <div className="text-center mb-4">
                    <h3
                      className={
                        (quizScore / module.quiz.length) * 100 >= 70
                          ? 'text-green-400'
                          : 'text-red-400'
                      }
                    >
                      {(quizScore / module.quiz.length) * 100 >= 70 ? '¡Aprobado!' : 'No Aprobado'}
                    </h3>
                    <p
                      className={
                        (quizScore / module.quiz.length) * 100 >= 70
                          ? 'text-green-300'
                          : 'text-red-300'
                      }
                    >
                      Obtuviste {quizScore} de {module.quiz.length} respuestas correctas (
                      {Math.round((quizScore / module.quiz.length) * 100)}%)
                    </p>
                  </div>
                </div>

                {/* Detailed Results */}
                <div className="space-y-4">
                  {module.quiz.map((question, qIndex) => {
                    const userAnswer = quizAnswers[question.id];
                    const isCorrect = userAnswer === question.correctAnswer;

                    return (
                      <div
                        key={question.id}
                        className={`border-2 rounded-lg p-6 ${
                          isCorrect ? 'border-green-400/50 bg-green-500/5' : 'border-red-400/50 bg-red-500/5'
                        }`}
                      >
                        <div className="flex items-start gap-3 mb-3">
                          {isCorrect ? (
                            <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                          ) : (
                            <XCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                          )}
                          <div className="flex-1">
                            <p className="text-cyan-400 mb-3">
                              {qIndex + 1}. {question.question}
                            </p>
                            <p className="text-cyan-300/80">
                              <span className="text-cyan-300/60">Tu respuesta: </span>
                              <span className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                                {question.options[userAnswer]}
                              </span>
                            </p>
                            {!isCorrect && (
                              <p className="text-cyan-300/80 mt-2">
                                <span className="text-cyan-300/60">Respuesta correcta: </span>
                                <span className="text-green-400">
                                  {question.options[question.correctAnswer]}
                                </span>
                              </p>
                            )}
                            <p className="text-cyan-300/70 mt-3 bg-black/50 p-3 rounded border border-cyan-500/20">
                              💡 {question.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex gap-4">
                  <button
                    onClick={resetQuiz}
                    className="flex-1 bg-cyan-500 text-black py-3 rounded-lg hover:bg-cyan-400 transition-all border-2 border-cyan-400 neon-glow"
                  >
                    Volver a Intentar
                  </button>
                  <button
                    onClick={onBack}
                    className="flex-1 bg-gray-700 text-cyan-400 py-3 rounded-lg hover:bg-gray-600 transition-all border-2 border-gray-600"
                  >
                    Volver a Módulos
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}