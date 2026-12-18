import { FLASHCARDS } from './data/flashcards.js';
import { CLINICAL_CASES } from './data/cases.js';
import { MODULES } from './data/modules.js';
import { HEPARIN_LESSONS } from './data/heparin.js';

const STORAGE_KEY = 'hemeward_hospitalist_state_v1';

function createDefaultState() {
  return {
    theme: 'dark',
    cards: {},            // cardId -> { reps, ease, intervalMin, dueAt, lastGrade, lapses }
    weakConcepts: {},     // conceptTag -> integer difficulty weight (1..5)
    moduleScores: {},     // moduleId -> { answered: { idx: chosenIdx }, completed: bool, score: number }
    caseProgress: {},     // caseId -> { stageAnswers: { stageIdx: chosenIdx }, completed: bool, cleanRun: bool }
    heparinLessons: {},   // lessonIdx -> boolean
    cascadeRevealed: [],  // factorIds currently unmasked in map mode
    cascadeQuizBest: 0,   // best score out of 10 in slot-matching sprint
    labQuizStats: { attempted: 0, correct: 0 },
    watchedVideos: {},    // videoId -> boolean
    totalReviews: 0
  };
}

export class CourseState {
  constructor() {
    this.data = this.load();
    this.listeners = new Set();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return { ...createDefaultState(), ...parsed };
    } catch {
      return createDefaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore storage quota errors in private mode
    }
    this.notify();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    for (const fn of this.listeners) fn(this.data);
  }

  setTheme(theme) {
    this.data.theme = theme === 'light' ? 'light' : 'dark';
    this.save();
  }

  toggleVideoWatched(id) {
    if (!id) return;
    if (!this.data.watchedVideos) this.data.watchedVideos = {};
    this.data.watchedVideos[id] = !this.data.watchedVideos[id];
    this.save();
  }

  // Adaptive Weak-Spot Tracking ("repetition of concepts I find difficult")
  flagDifficultConcept(conceptTag, weightDelta = 2) {
    if (!conceptTag) return;
    const current = this.data.weakConcepts[conceptTag] || 0;
    this.data.weakConcepts[conceptTag] = Math.min(6, current + weightDelta);

    // Pull due dates of matching flashcards to NOW so they surface immediately in Active Recall
    const now = Date.now();
    for (const fc of FLASHCARDS) {
      if (fc.conceptTag === conceptTag) {
        const prev = this.data.cards[fc.id] || { reps: 0, ease: 2.5, intervalMin: 0, lapses: 0 };
        this.data.cards[fc.id] = {
          ...prev,
          dueAt: Math.min(prev.dueAt || now, now)
        };
      }
    }
    this.save();
  }

  reinforceConcept(conceptTag, amount = 1) {
    if (!conceptTag || !this.data.weakConcepts[conceptTag]) return;
    const next = this.data.weakConcepts[conceptTag] - amount;
    if (next <= 0) {
      delete this.data.weakConcepts[conceptTag];
    } else {
      this.data.weakConcepts[conceptTag] = next;
    }
    this.save();
  }

  toggleConceptBookmark(conceptTag) {
    if (!conceptTag) return false;
    if (this.data.weakConcepts[conceptTag]) {
      delete this.data.weakConcepts[conceptTag];
      this.save();
      return false;
    } else {
      this.flagDifficultConcept(conceptTag, 3);
      return true;
    }
  }

  getWeakConceptEntries() {
    return Object.entries(this.data.weakConcepts)
      .filter(([, w]) => w > 0)
      .sort((a, b) => b[1] - a[1]);
  }

  // Modified SM-2 Flashcard Grading: grade 1 = Hard/Again, 2 = Good/Hesitated, 3 = Cold/Mastered
  gradeCard(cardId, grade) {
    const card = FLASHCARDS.find((c) => c.id === cardId);
    if (!card) return;

    const now = Date.now();
    const prev = this.data.cards[cardId] || {
      reps: 0,
      ease: 2.5,
      intervalMin: 0,
      dueAt: 0,
      lastGrade: null,
      lapses: 0
    };

    let { reps, ease, intervalMin, lapses } = prev;
    let lastGrade = 'good';

    if (grade === 1) {
      reps = 0;
      lapses += 1;
      ease = Math.max(1.3, ease - 0.2);
      intervalMin = 2; // due again in 2 minutes
      lastGrade = 'hard';
      this.flagDifficultConcept(card.conceptTag, 2);
    } else if (grade === 2) {
      reps += 1;
      intervalMin = reps === 1 ? 15 : reps === 2 ? 720 : Math.round(intervalMin * ease * 0.85);
      lastGrade = 'good';
      this.reinforceConcept(card.conceptTag, 1);
    } else {
      reps += 1;
      ease = Math.min(3.0, ease + 0.12);
      intervalMin = reps === 1 ? 1440 : reps === 2 ? 4320 : Math.round(intervalMin * ease);
      lastGrade = 'easy';
      this.reinforceConcept(card.conceptTag, 2);
    }

    this.data.cards[cardId] = {
      reps,
      ease,
      intervalMin,
      dueAt: now + intervalMin * 60 * 1000,
      lastGrade,
      lapses
    };
    this.data.totalReviews = (this.data.totalReviews || 0) + 1;
    this.save();
  }

  getDueCardsCount() {
    const now = Date.now();
    return FLASHCARDS.filter((fc) => {
      const st = this.data.cards[fc.id];
      return !st || !st.dueAt || st.dueAt <= now;
    }).length;
  }

  recordModuleCheckpoint(moduleId, qIdx, chosenIdx, isCorrect, conceptTag) {
    const modState = this.data.moduleScores[moduleId] || { answered: {}, completed: false, score: 0 };
    modState.answered[qIdx] = chosenIdx;

    const mod = MODULES.find((m) => m.id === moduleId);
    if (mod) {
      let score = 0;
      mod.checkpoint.forEach((item, i) => {
        if (modState.answered[i] === item.correct) score += 1;
      });
      modState.score = score;
      modState.completed = Object.keys(modState.answered).length === mod.checkpoint.length;
    }

    this.data.moduleScores[moduleId] = modState;
    if (!isCorrect) {
      this.flagDifficultConcept(conceptTag, 2);
    } else {
      this.reinforceConcept(conceptTag, 1);
    }
    this.save();
  }

  resetModuleCheckpoint(moduleId) {
    delete this.data.moduleScores[moduleId];
    this.save();
  }

  recordCaseStage(caseId, stageIdx, chosenIdx, isCorrect, conceptTag) {
    const cur = this.data.caseProgress[caseId] || { stageAnswers: {}, completed: false, cleanRun: true };
    if (cur.stageAnswers[stageIdx] === undefined && !isCorrect) {
      cur.cleanRun = false;
    }
    cur.stageAnswers[stageIdx] = chosenIdx;

    const c = CLINICAL_CASES.find((x) => x.id === caseId);
    if (c && Object.keys(cur.stageAnswers).length >= c.stages.length) {
      const allRight = c.stages.every((st, idx) => cur.stageAnswers[idx] === st.correct);
      if (allRight) cur.completed = true;
    }

    this.data.caseProgress[caseId] = cur;
    if (!isCorrect) {
      this.flagDifficultConcept(conceptTag, 2);
    } else {
      this.reinforceConcept(conceptTag, 1);
    }
    this.save();
  }

  resetCase(caseId) {
    delete this.data.caseProgress[caseId];
    this.save();
  }

  completeHeparinLesson(lessonIdx) {
    if (!this.data.heparinLessons) this.data.heparinLessons = {};
    this.data.heparinLessons[lessonIdx] = true;
    this.save();
  }

  resetHeparinLessons() {
    this.data.heparinLessons = {};
    this.save();
  }

  recordCascadeQuizScore(score) {
    if (score > (this.data.cascadeQuizBest || 0)) {
      this.data.cascadeQuizBest = score;
      this.save();
    }
  }

  recordLabQuizAttempt(isCorrect, conceptTag) {
    this.data.labQuizStats.attempted += 1;
    if (isCorrect) {
      this.data.labQuizStats.correct += 1;
      this.reinforceConcept(conceptTag, 1);
    } else {
      this.flagDifficultConcept(conceptTag, 2);
    }
    this.save();
  }

  getMasterySummary() {
    const masteredCards = FLASHCARDS.filter((fc) => {
      const st = this.data.cards[fc.id];
      return st && st.reps >= 1 && st.lastGrade !== 'hard';
    }).length;

    const completedCases = CLINICAL_CASES.filter((c) => this.data.caseProgress[c.id]?.completed).length;
    const completedModules = MODULES.filter((m) => this.data.moduleScores[m.id]?.completed).length;
    const completedHeparin = HEPARIN_LESSONS.filter((_, idx) => Boolean(this.data.heparinLessons?.[idx])).length;
    const cascadeBest = this.data.cascadeQuizBest || 0;

    // Weighted hospitalist mastery: 30% cases, 30% active recall cards, 15% modules, 15% heparin lab, 10% backbone/cascade
    const pct = Math.round(
      (completedCases / CLINICAL_CASES.length) * 30 +
      (masteredCards / FLASHCARDS.length) * 30 +
      (completedModules / MODULES.length) * 15 +
      (completedHeparin / HEPARIN_LESSONS.length) * 15 +
      (cascadeBest / 10) * 10
    );

    return {
      pct: Math.min(100, pct),
      masteredCards,
      totalCards: FLASHCARDS.length,
      completedCases,
      totalCases: CLINICAL_CASES.length,
      completedModules,
      totalModules: MODULES.length,
      completedHeparin,
      totalHeparin: HEPARIN_LESSONS.length,
      cascadeBest
    };
  }

  exportJSON() {
    return JSON.stringify(this.data, null, 2);
  }

  importJSON(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    if (!parsed || typeof parsed !== 'object') throw new Error('Invalid backup file');
    this.data = { ...createDefaultState(), ...parsed };
    this.save();
  }

  resetAll() {
    const theme = this.data.theme;
    this.data = createDefaultState();
    this.data.theme = theme;
    this.save();
  }
}
