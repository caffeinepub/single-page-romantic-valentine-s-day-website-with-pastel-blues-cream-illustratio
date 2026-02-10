import { useState } from 'react';
import { useLocalStorageState } from './useLocalStorageState';
import { defaultGallery, defaultLoveReasons, defaultLoveLetter } from '@/content/editableDefaults';
import type { GalleryItem, LoveReason } from '@/content/editableDefaults';

export interface EditableContent {
  gallery: GalleryItem[];
  loveReasons: LoveReason[];
  loveLetter: string[];
}

// Normalize love reasons to always have exactly 4 items
function normalizeLoveReasons(reasons: LoveReason[]): LoveReason[] {
  const normalized = [...reasons];
  
  // Pad with defaults if less than 4
  while (normalized.length < 4) {
    const index = normalized.length;
    normalized.push(defaultLoveReasons[index] || {
      title: `Reason ${index + 1}`,
      text: 'Add your reason here...',
    });
  }
  
  // Truncate if more than 4
  return normalized.slice(0, 4);
}

export function useEditableSections() {
  const [savedContent, setSavedContent, resetStorage] = useLocalStorageState<EditableContent>(
    'valentine-editable-content',
    {
      gallery: defaultGallery,
      loveReasons: normalizeLoveReasons(defaultLoveReasons),
      loveLetter: defaultLoveLetter,
    }
  );

  const [isEditMode, setIsEditMode] = useState(false);
  const [draftContent, setDraftContent] = useState<EditableContent>(savedContent);

  const enterEditMode = () => {
    setDraftContent(savedContent);
    setIsEditMode(true);
  };

  const exitEditMode = () => {
    setIsEditMode(false);
  };

  const saveChanges = () => {
    // Normalize love reasons before saving
    const normalizedContent = {
      ...draftContent,
      loveReasons: normalizeLoveReasons(draftContent.loveReasons),
    };
    setSavedContent(normalizedContent);
    setIsEditMode(false);
  };

  const cancelChanges = () => {
    setDraftContent(savedContent);
    setIsEditMode(false);
  };

  const resetToDefaults = () => {
    const defaults = {
      gallery: defaultGallery,
      loveReasons: normalizeLoveReasons(defaultLoveReasons),
      loveLetter: defaultLoveLetter,
    };
    setSavedContent(defaults);
    setDraftContent(defaults);
    resetStorage();
  };

  const updateDraft = (updates: Partial<EditableContent>) => {
    setDraftContent((prev) => ({ ...prev, ...updates }));
  };

  return {
    isEditMode,
    content: isEditMode ? draftContent : savedContent,
    enterEditMode,
    exitEditMode,
    saveChanges,
    cancelChanges,
    resetToDefaults,
    updateDraft,
  };
}
