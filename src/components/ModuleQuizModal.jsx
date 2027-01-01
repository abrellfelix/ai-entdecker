import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';

export default function ModuleQuizModal({ moduleItem, onClose, onSaveResult }) {
  const questions = moduleItem?.quiz?.questions || [];
  const [step, setStep] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!moduleItem || questions.length === 0) return null;

  const current = questions[step];
  const answered = selectedIndex !== null;

  const handleChoose = (idx) => {
    if (answered) return;
    setSelectedIndex(idx);
    if (idx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 < questions.length) {
      setStep((s) => s + 1);
      setSelectedIndex(null);
    } else {
      setFinished(true);
      onSaveResult(moduleItem.id, score, questions.length);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setSelectedIndex(null);
    setScore(0);
    setFinished(false);
  };

  const passed = score >= Math.ceil(questions.length * 0.66);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="quiz-modal-title">
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <h2 id="quiz-modal-title">{moduleItem.quiz.title}</h2>
            <p className="form-hint">
              {finished ? 'Auswertung' : `Frage ${step + 1} von ${questions.length}`}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Quiz schließen">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {!finished ? (
            <>
              <div className="progress-track" style={{ height: 6 }}>
                <div
                  className="progress-fill"
                  style={{ width: `${((step + (answered ? 1 : 0)) / questions.length) * 100}%` }}
                />
              </div>

              <h3 style={{ fontSize: '1.05rem', lineHeight: 1.4 }}>{current.question}</h3>

              <div className="quiz-options">
                {current.options.map((option, idx) => {
                  let cls = 'quiz-option-btn';
                  if (answered) {
                    if (idx === current.correctIndex) cls += ' correct';
                    else if (idx === selectedIndex) cls += ' wrong';
                  }
                  return (
                    <button
                      key={idx}
                      id={`quiz-opt-${idx}`}
                      type="button"
                      className={cls}
                      onClick={() => handleChoose(idx)}
                      disabled={answered}
                    >
                      {answered && idx === current.correctIndex && <CheckCircle2 size={18} style={{ flexShrink: 0 }} />}
                      {answered && idx === selectedIndex && idx !== current.correctIndex && (
                        <XCircle size={18} style={{ flexShrink: 0 }} />
                      )}
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className="quiz-explanation">
                  <strong style={{ display: 'block', marginBottom: 4, color: 'var(--text-primary)' }}>
                    {selectedIndex === current.correctIndex ? 'Richtig!' : 'Knapp daneben – gut zu wissen:'}
                  </strong>
                  {current.explanation}
                </div>
              )}
            </>
          ) : (
            <div className="quiz-score-box">
              <Trophy size={42} style={{ color: passed ? 'var(--amber)' : 'var(--text-muted)' }} />
              <div className="quiz-score-number">
                {score} / {questions.length}
              </div>
              <h3>{passed ? 'Stark gemacht!' : 'Guter Start – versuch es gleich noch einmal!'}</h3>
              <p className="page-intro-lead">
                {passed
                  ? 'Du hast das Modul sicher im Griff und dein Ergebnis wurde lokal gespeichert.'
                  : 'Kein Problem – das Quiz dient nur dir zum Festigen. Schau dir die Erklärungen an und starte noch eine Runde.'}
              </p>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {!finished ? (
            <>
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Abbrechen
              </button>
              <button
                id="quiz-next-btn"
                type="button"
                className="btn btn-primary"
                disabled={!answered}
                onClick={handleNext}
              >
                {step + 1 < questions.length ? 'Nächste Frage' : 'Ergebnis anzeigen'}
                <ArrowRight size={16} />
              </button>
            </>
          ) : (
            <>
              <button type="button" className="btn btn-secondary" onClick={handleRestart}>
                <RotateCcw size={15} />
                Nochmal spielen
              </button>
              <button id="quiz-done-btn" type="button" className="btn btn-primary" onClick={onClose}>
                Fertig
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
