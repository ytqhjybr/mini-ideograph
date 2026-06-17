"use client";

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface Idea {
    id: string;
    title: string;
    source?: string;
    contentType?: string;
    rating?: number;
}

interface MyIdeasSectionProps {
    ideas: Idea[];
    onDeleteIdea: (id: string) => void;
}

const contentTypeColors: Record<string, string> = {
    пост: 'bg-blue-100 text-blue-800',
    статья: 'bg-green-100 text-green-800',
    видео: 'bg-red-100 text-red-800',
    подкаст: 'bg-purple-100 text-purple-800',
};

export function MyIdeasSection({ ideas, onDeleteIdea }: MyIdeasSectionProps) {
    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-bold">Мои идеи</h2>
            {ideas.length === 0 && (
                <p className="text-gray-500">Пока нет ни одной идеи. Добавьте первую!</p>
            )}
            {ideas.map((idea) => (
                <Card key={idea.id}>
                    <div className="flex justify-between items-start p-4 gap-4">
                        <div className="flex flex-col gap-1 flex-1">
                            <span className="text-lg font-semibold">{idea.title}</span>
                            <div className="flex items-center gap-2 flex-wrap">
                                {idea.contentType && (
                                    <Badge className={contentTypeColors[idea.contentType] || 'bg-gray-100'}>
                                        {idea.contentType}
                                    </Badge>
                                )}
                                {idea.rating && (
                                    <span className="text-sm text-yellow-600">
                                        {'★'.repeat(idea.rating)}{'☆'.repeat(5 - idea.rating)}
                                    </span>
                                )}
                                {idea.source && (
                                    <Badge variant="outline">
                                        {new URL(idea.source).hostname}
                                    </Badge>
                                )}
                            </div>
                        </div>
                        <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => onDeleteIdea(idea.id)}
                        >
                            Удалить
                        </Button>
                    </div>
                </Card>
            ))}
        </div>
    );
}