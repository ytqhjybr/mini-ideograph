"use client";

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export interface NewIdea {
    title: string;
    source: string;
    contentType: string;
    rating: number;
}

export function AddIdeaForm({ onAddIdea }: { onAddIdea: (idea: NewIdea) => void }) {
    const [title, setTitle] = useState('');
    const [source, setSource] = useState('');
    const [contentType, setContentType] = useState('пост');
    const [rating, setRating] = useState(3);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAddIdea({
            title: title.trim(),
            source: source.trim(),
            contentType,
            rating,
        });
        setTitle('');
        setSource('');
        setContentType('пост');
        setRating(3);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6 p-4 border rounded-lg bg-white shadow-sm">
            <h3 className="text-lg font-semibold">Новая идея для контента</h3>
            <Input
                placeholder="Заголовок идеи"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <Input
                placeholder="Источник (URL)"
                value={source}
                onChange={(e) => setSource(e.target.value)}
            />
            <div className="flex gap-2 items-center">
                <label className="text-sm font-medium">Тип:</label>
                <select
                    value={contentType}
                    onChange={(e) => setContentType(e.target.value)}
                    className="border rounded px-2 py-1 text-sm"
                >
                    <option value="пост">Пост</option>
                    <option value="статья">Статья</option>
                    <option value="видео">Видео</option>
                    <option value="подкаст">Подкаст</option>
                </select>
            </div>
            <div className="flex gap-2 items-center">
                <label className="text-sm font-medium">Оценка:</label>
                <input
                    type="range"
                    min="1"
                    max="5"
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-32"
                />
                <span className="text-sm">{rating}/5</span>
            </div>
            <Button type="submit">Добавить</Button>
        </form>
    );
}