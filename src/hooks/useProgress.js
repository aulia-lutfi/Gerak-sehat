import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { LEARNING_CATEGORIES, PASSING_SCORE, getCategoryById } from '../data/learningData';

const STORAGE_KEY = 'gerak_sehat_abulyatama_progress_v1';

const DEFAULT_STATE = {
  completedMaterials: [], // array of materialId
  passedCategories: [],   // array of categoryId
  quizHistory: [],        // array of { id, categoryId, categoryTitle, score, correctCount, totalQuestions, passed, timestamp }
};

function loadInitialState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      completedMaterials: Array.isArray(parsed.completedMaterials) ? parsed.completedMaterials : [],
      passedCategories: Array.isArray(parsed.passedCategories) ? parsed.passedCategories : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Abaikan jika storage penuh/dibatasi browser
    }
  }, [progress]);

  const isMaterialCompleted = useCallback(
    (materialId) => progress.completedMaterials.includes(materialId),
    [progress.completedMaterials]
  );

  const isCategoryPassed = useCallback(
    (categoryId) => progress.passedCategories.includes(categoryId),
    [progress.passedCategories]
  );

  const isCategoryUnlocked = useCallback(
    (categoryId) => {
      const idx = LEARNING_CATEGORIES.findIndex((c) => c.id === categoryId);
      if (idx <= 0) return idx === 0;
      const prevCategory = LEARNING_CATEGORIES[idx - 1];
      const allPrevMaterialsDone = prevCategory.materials.every((m) =>
        progress.completedMaterials.includes(m.id)
      );
      return allPrevMaterialsDone && progress.passedCategories.includes(prevCategory.id);
    },
    [progress.completedMaterials, progress.passedCategories]
  );

  const areCategoryMaterialsCompleted = useCallback(
    (categoryId) => {
      const cat = getCategoryById(categoryId);
      if (!cat) return false;
      return cat.materials.every((m) => progress.completedMaterials.includes(m.id));
    },
    [progress.completedMaterials]
  );

  const isCategoryCompleted = useCallback(
    (categoryId) => areCategoryMaterialsCompleted(categoryId) && isCategoryPassed(categoryId),
    [areCategoryMaterialsCompleted, isCategoryPassed]
  );

  const getCategoryStatus = useCallback(
    (categoryId) => {
      if (!isCategoryUnlocked(categoryId)) return 'locked';
      if (isCategoryCompleted(categoryId)) return 'completed';
      return 'in_progress';
    },
    [isCategoryUnlocked, isCategoryCompleted]
  );

  const isMaterialUnlocked = useCallback(
    (categoryId, materialId) => {
      if (!isCategoryUnlocked(categoryId)) return false;
      const cat = getCategoryById(categoryId);
      if (!cat) return false;
      const matIdx = cat.materials.findIndex((m) => m.id === materialId);
      if (matIdx <= 0) return matIdx === 0;
      const prevMat = cat.materials[matIdx - 1];
      return progress.completedMaterials.includes(prevMat.id);
    },
    [isCategoryUnlocked, progress.completedMaterials]
  );

  const isQuizUnlocked = useCallback(
    (categoryId) => isCategoryUnlocked(categoryId) && areCategoryMaterialsCompleted(categoryId),
    [isCategoryUnlocked, areCategoryMaterialsCompleted]
  );

  const completeMaterial = useCallback((materialId) => {
    setProgress((prev) => {
      if (prev.completedMaterials.includes(materialId)) return prev;
      return {
        ...prev,
        completedMaterials: [...prev.completedMaterials, materialId],
      };
    });
  }, []);

  const recordQuizAttempt = useCallback(({ categoryId, categoryTitle, score, correctCount, totalQuestions }) => {
    const passed = score >= PASSING_SCORE;
    const newAttempt = {
      id: `${categoryId}-${Date.now()}`,
      categoryId,
      categoryTitle,
      score,
      correctCount,
      totalQuestions,
      passed,
      timestamp: new Date().toISOString(),
    };

    setProgress((prev) => {
      const updatedPassed =
        passed && !prev.passedCategories.includes(categoryId)
          ? [...prev.passedCategories, categoryId]
          : prev.passedCategories;

      return {
        ...prev,
        passedCategories: updatedPassed,
        quizHistory: [newAttempt, ...prev.quizHistory],
      };
    });

    return newAttempt;
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
  }, []);

  const getBestScore = useCallback(
    (categoryId) => {
      const attempts = progress.quizHistory.filter((q) => q.categoryId === categoryId);
      if (attempts.length === 0) return null;
      return Math.max(...attempts.map((a) => a.score));
    },
    [progress.quizHistory]
  );

  const stats = useMemo(() => {
    const totalMaterialsCount = LEARNING_CATEGORIES.reduce((acc, cat) => acc + cat.materials.length, 0);
    const completedMaterialsCount = LEARNING_CATEGORIES.reduce(
      (acc, cat) =>
        acc + cat.materials.filter((m) => progress.completedMaterials.includes(m.id)).length,
      0
    );
    const totalQuizzesCount = LEARNING_CATEGORIES.length;
    const passedQuizzesCount = LEARNING_CATEGORIES.filter((cat) =>
      progress.passedCategories.includes(cat.id)
    ).length;

    const totalMilestones = totalMaterialsCount + totalQuizzesCount;
    const completedMilestones = completedMaterialsCount + passedQuizzesCount;
    const overallPercentage =
      totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

    const allCategoriesCompleted = passedQuizzesCount === totalQuizzesCount && completedMaterialsCount === totalMaterialsCount;

    return {
      totalMaterialsCount,
      completedMaterialsCount,
      totalQuizzesCount,
      passedQuizzesCount,
      overallPercentage,
      allCategoriesCompleted,
    };
  }, [progress.completedMaterials, progress.passedCategories]);

  const value = useMemo(
    () => ({
      progress,
      stats,
      isMaterialCompleted,
      isCategoryPassed,
      isCategoryUnlocked,
      areCategoryMaterialsCompleted,
      isCategoryCompleted,
      getCategoryStatus,
      isMaterialUnlocked,
      isQuizUnlocked,
      completeMaterial,
      recordQuizAttempt,
      resetProgress,
      getBestScore,
    }),
    [
      progress,
      stats,
      isMaterialCompleted,
      isCategoryPassed,
      isCategoryUnlocked,
      areCategoryMaterialsCompleted,
      isCategoryCompleted,
      getCategoryStatus,
      isMaterialUnlocked,
      isQuizUnlocked,
      completeMaterial,
      recordQuizAttempt,
      resetProgress,
      getBestScore,
    ]
  );

  return React.createElement(ProgressContext.Provider, { value }, children);
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress harus digunakan di dalam ProgressProvider');
  }
  return ctx;
}
