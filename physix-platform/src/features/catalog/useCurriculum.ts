import { useEffect, useState } from 'react';

import { CATALOG } from '@/content/labContent';

export const grades = [6, 7, 8, 9, 10, 11, 12];
const storageKey = 'physix.library.grade';

interface Chapter {
    grade: number;
    number: string;
    vi: string;
    en: string;
    lessons: Record<string, number | null>;
}

function initialGrade() {
    try {
        const value = Number(localStorage.getItem(storageKey));
        return grades.includes(value) ? value : 0;
    } catch {
        return 0;
    }
}

// A partial or stale index must not silently hide experiments.
function validIndex(value: unknown): value is Chapter[] {
    if (!Array.isArray(value)) return false;
    const remaining = new Set<string>(CATALOG.map((item) => item.useCaseId));
    const seen = new Set<string>();
    for (const chapter of value) {
        if (
            !chapter ||
            !grades.includes(chapter.grade) ||
            !chapter.lessons ||
            typeof chapter.number !== 'string' ||
            typeof chapter.vi !== 'string' ||
            typeof chapter.en !== 'string'
        )
            return false;
        const key = chapter.grade + '-' + chapter.number;
        if (seen.has(key)) return false;
        seen.add(key);
        for (const [id, lesson] of Object.entries(chapter.lessons)) {
            if (
                !remaining.delete(id) ||
                (lesson !== null &&
                    (typeof lesson !== 'number' || !Number.isInteger(lesson) || lesson < 1))
            )
                return false;
        }
    }
    return remaining.size === 0;
}

export function useCurriculum() {
    const [grade, setGrade] = useState(initialGrade);
    const [chapter, setChapter] = useState('');
    const [index, setIndex] = useState<Chapter[] | null>(null);
    const [failed, setFailed] = useState(false);
    const active = grade !== 0;

    useEffect(() => {
        if (!active || index || failed) return;
        const controller = new AbortController();
        const { signal } = controller;
        async function load() {
            try {
                const response = await fetch(import.meta.env.BASE_URL + 'curriculum.json', {
                    signal,
                    cache: 'no-cache',
                });
                if (!response.ok) throw new Error('Curriculum unavailable');
                const data: unknown = await response.json();
                if (!validIndex(data)) throw new Error('Incomplete curriculum');
                if (!signal.aborted) setIndex(data);
            } catch {
                if (!signal.aborted) setFailed(true);
            }
        }
        void load();
        return () => controller.abort();
    }, [active, index, failed]);

    function chooseGrade(next: number) {
        setGrade(next);
        setChapter('');
        setFailed(false);
        try {
            localStorage.setItem(storageKey, String(next));
        } catch {
            // Preference storage may be unavailable in private browsing.
        }
    }

    const chapters = index?.filter((item) => item.grade === grade) ?? [];
    const selected = chapters.filter((item) => !chapter || chapter === item.number);
    const entries = selected.flatMap((item) =>
        Object.entries(item.lessons).map(
            ([id, lesson]) => [id, { chapter: item, lesson }] as const,
        ),
    );
    return {
        grade,
        chooseGrade,
        chapter,
        setChapter,
        chapters,
        entries,
        loading: active && !index && !failed,
        failed: active && failed,
        retry: () => setFailed(false),
    };
}
