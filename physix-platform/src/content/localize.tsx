import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';

import { type Locale, useLocaleStore } from '@/store/useLocaleStore';

import { VI } from './vi';

export function translateText(source: string, locale: Locale): string {
    if (locale === 'en' || !source.trim()) return source;
    const key = source.trim().replace(/\s+/g, ' ');
    let translated = VI[key];
    if (!translated) {
        const rules: [RegExp, string][] = [
            [/^TRIAL (\d+) \/ 6$/, 'LƯỢT ĐO $1 / 6'],
            [/^Trial (\d+)$/, 'Lượt đo $1'],
            [/^Trials ([\d &]+)$/, 'Lượt đo $1'],
            [/^Guided · Trial (\d+)\/6$/, 'Có hướng dẫn · Lượt đo $1/6'],
            [/^(\d+) confirmed (trials|trial)$/, '$1 lượt đo đã ghi'],
            [
                /^(\d+) (responses|response) remaining across four conclusion groups\.$/,
                'Còn $1 câu trả lời trong bốn nhóm kết luận.',
            ],
            [/^Select trial (\d+)$/, 'Chọn lượt đo $1'],
            [/^View (.+) introduction$/, 'Xem giới thiệu $1'],
            [
                /^This clears the (\d+) confirmed readings in this (Guided|Open Lab) attempt\. Retry trial keeps confirmed readings instead\.$/,
                'Thao tác này xóa $1 lượt đã ghi trong lần thực hành này. Chọn Đo lại để giữ các lượt đã ghi.',
            ],
            [/^(\d+(?:\.\d+)?) degrees$/, '$1 độ'],
        ];
        for (const [pattern, replacement] of rules)
            if (pattern.test(key)) {
                translated = key.replace(pattern, replacement);
                break;
            }
        const trialTip =
            /^Prepare trial (\d+): set the length to ([\d.]+) m and mass to ([\d.]+) g\. Then select Run, drag the bob to ([\d.]+)° and release it\.$/.exec(
                key,
            );
        if (trialTip)
            translated = `Chuẩn bị lượt ${trialTip[1]}: đặt chiều dài ${trialTip[2]} m và khối lượng ${trialTip[3]} g. Bấm Chuẩn bị, kéo quả nặng đến ${trialTip[4]}° rồi thả.`;
        const plot =
            /^Period against length, (\d+) measured trials( and small-angle reference curve)?$/.exec(
                key,
            );
        if (plot)
            translated = `Chu kì theo chiều dài, ${plot[1]} lượt đo${plot[2] ? ' và đường tham chiếu góc nhỏ' : ''}`;
    }
    if (!translated) return source;
    return source.replace(source.trim(), translated);
}

/** Translate declarative React output, never mutate DOM text or data/IDs.
 * Components keep English source copy; only rendered children and accessible
 * text attributes are localized. Inputs, handlers, keys and physical values
 * are untouched. Each composed UI component subscribes independently.
 */
export function localizeNode(node: ReactNode, locale: Locale): ReactNode {
    if (typeof node === 'string') return translateText(node, locale);
    if (Array.isArray(node)) return Children.map(node, (child) => localizeNode(child, locale));
    if (!isValidElement(node)) return node;
    const element = node as ReactElement<Record<string, unknown>>;
    const props: Record<string, unknown> = {};
    for (const key of ['title', 'aria-label', 'aria-valuetext', 'placeholder', 'alt']) {
        if (typeof element.props[key] === 'string')
            props[key] = translateText(element.props[key], locale);
    }
    if ('children' in element.props)
        props.children = Children.map(element.props.children as ReactNode, (child) =>
            localizeNode(child, locale),
        );
    return cloneElement(element, props);
}

export function useLocale() {
    const locale = useLocaleStore((state) => state.locale);
    return {
        locale,
        t: (text: string) => translateText(text, locale),
        localize: (node: ReactNode) => localizeNode(node, locale),
    };
}
