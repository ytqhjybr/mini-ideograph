"use client";

import { AddIdeaForm, NewIdea } from '@/components/add-idea-form';
import { MyIdeasSection } from '@/components/my-ideas-section';
import { getSavedIdeas, SavedIdea } from '@/data/user/savedIdeas';
import { useEffect, useState } from 'react';
import { DashboardHeading } from './dashboard-heading';

const STORAGE_KEY = 'mini-ideograph-ideas';

function loadIdeasFromStorage(): SavedIdea[] {
  if (typeof window === 'undefined') return getSavedIdeas();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // если данные повреждены — начнём с мок-данных
  }
  return getSavedIdeas();
}

function saveIdeasToStorage(ideas: SavedIdea[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
  } catch {
    // ничего не делаем
  }
}

export default function DashboardPage() {
  const [ideas, setIdeas] = useState<SavedIdea[]>(loadIdeasFromStorage);

  useEffect(() => {
    saveIdeasToStorage(ideas);
  }, [ideas]);

  const handleAddIdea = (newIdea: NewIdea) => {
    const idea: SavedIdea = {
      id: String(Date.now()),
      title: newIdea.title,
      source: newIdea.source || undefined,
      contentType: newIdea.contentType,
      rating: newIdea.rating,
    };
    setIdeas((prev) => [idea, ...prev]);
  };

  const handleDeleteIdea = (id: string) => {
    setIdeas((prev) => prev.filter((idea) => idea.id !== id));
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
      <DashboardHeading />
      <AddIdeaForm onAddIdea={handleAddIdea} />
      <MyIdeasSection ideas={ideas} onDeleteIdea={handleDeleteIdea} />
    </div>
  );
}