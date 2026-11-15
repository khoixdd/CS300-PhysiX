import {
    type FinalAssessment,
    kilogramsToGrams,
    type LabMode,
    measuredPeriod,
    type PendulumTrialRecord,
    radToDeg,
} from '@/experiments/simple-pendulum';
import { plotPoints } from '@/utils/plotPoints';

/** Small, dependency-free PDF writer for the English lab report. All values
 * originate from confirmed records and the domain analysis, never UI scraping.
 */
export function createPendulumReport(
    records: readonly PendulumTrialRecord[],
    mode: LabMode,
    assessment: FinalAssessment | null,
): Blob {
    if (!records.length) throw new Error('Select at least one confirmed trial.');
    const pages: string[][] = [[]];
    let y = 784;
    const ascii = (text: string) =>
        text
            .replace(/π/g, 'pi')
            .replace(/√/g, 'sqrt')
            .replace(/θ/g, 'theta')
            .replace(/°/g, ' deg')
            .replace(/[–—]/g, '-')
            .replace(/≤/g, '<=')
            .replace(/[^\x20-\x7e]/g, '')
            .replace(/([\\()])/g, '\\$1');
    const add = (command: string) => pages[pages.length - 1].push(command);
    const ensure = (height: number) => {
        if (y - height < 60) {
            pages.push([]);
            y = 784;
        }
    };
    const line = (text: string, size = 10, color = '0.18 0.23 0.31') => {
        ensure(size + 12);
        add(`${color} rg BT /F1 ${size} Tf 1 0 0 1 45 ${y} Tm (${ascii(text)}) Tj ET`);
        y -= size + 9;
    };
    const paragraph = (text: string) => {
        let current = '';
        for (const word of text.split(' ')) {
            if ((current + word).length > 93) {
                line(current);
                current = '';
            }
            current += `${word} `;
        }
        if (current) line(current);
    };
    const section = (text: string) => {
        ensure(60);
        y -= 13;
        line(text, 13, '0.13 0.31 0.72');
        add(`0.85 0.89 0.94 RG 45 ${y + 4} m 550 ${y + 4} l S`);
        y -= 10;
    };
    line('PHYSIX / LAB REPORT', 10, '0.13 0.31 0.72');
    y -= 16;
    line('Simple Pendulum', 26);
    line(
        `${mode === 'guided' ? 'Guided Lab' : 'Open Lab'} | ${records.length} confirmed trials | ${new Date().toLocaleDateString('en-GB')}`,
    );
    paragraph(
        'Objective: investigate the effects of string length, bob mass and small initial angle on the pendulum period.',
    );
    section('Model and method');
    paragraph(
        'Length is measured from the suspension point to the bob centre. The string is massless and inextensible; air resistance and pivot friction are neglected. Gravity g = 9.8 m/s^2. Small-angle reference: T = 2*pi*sqrt(l/g).',
    );
    paragraph(
        'Elapsed time is the user-operated stopwatch interval. T measured = elapsed time / requested oscillations. A requested count of ten does not prove that ten cycles were actually counted.',
    );
    section('Confirmed measurements');
    const columns = [45, 95, 170, 245, 330, 380, 460];
    const row = (cells: string[]) => {
        ensure(24);
        cells.forEach((cell, i) =>
            add(
                `0.18 0.23 0.31 rg BT /F1 9 Tf 1 0 0 1 ${columns[i]} ${y} Tm (${ascii(cell)}) Tj ET`,
            ),
        );
        y -= 22;
    };
    const headings = [
        'Trial',
        'Length (m)',
        'Mass (g)',
        'Angle (deg)',
        'N',
        'Time (s)',
        'Period (s)',
    ];
    row(headings);
    records.forEach((record) => {
        if (y < 90) {
            ensure(35);
            row(headings);
        }
        row([
            String(record.trial),
            record.lengthM.toFixed(2),
            kilogramsToGrams(record.massKg).toFixed(0),
            Math.abs(radToDeg(record.releaseAngleRad)).toFixed(1),
            String(record.oscillationCount),
            record.elapsedS.toFixed(3),
            measuredPeriod(record.elapsedS, record.oscillationCount).toFixed(3),
        ]);
    });
    section('Measured period against length');
    ensure(205);
    const left = 80,
        base = y - 160,
        chartWidth = 440,
        chartHeight = 135;
    const ymax = Math.max(
        2.8,
        ...records.map((record) => measuredPeriod(record.elapsedS, record.oscillationCount) * 1.15),
    );
    add(
        `0.80 0.85 0.91 RG 0.7 w ${left} ${base} m ${left + chartWidth} ${base} l S ${left} ${base} m ${left} ${base + chartHeight} l S`,
    );
    [0.2, 0.5, 0.8, 1.1, 1.5].forEach((value) =>
        add(
            `0.25 0.3 0.4 rg BT /F1 8 Tf 1 0 0 1 ${left + ((value - 0.2) / 1.3) * chartWidth - 7} ${base - 15} Tm (${value.toFixed(2)}) Tj ET`,
        ),
    );
    for (let i = 0; i <= 3; i++) {
        const value = (ymax * i) / 3;
        add(
            `0.25 0.3 0.4 rg BT /F1 8 Tf 1 0 0 1 ${left - 28} ${base + (i / 3) * chartHeight - 3} Tm (${value.toFixed(1)}) Tj ET`,
        );
    }
    plotPoints(records).forEach(({ lengthM, periodS, trials }) => {
        const x = left + ((lengthM - 0.2) / 1.3) * chartWidth;
        const py = base + (periodS / ymax) * chartHeight;
        add(
            `0.15 0.38 0.92 rg ${x - 2.5} ${py - 2.5} 5 5 re f BT /F1 8 Tf 1 0 0 1 ${x + 6} ${py + 5} Tm (${trials.join(', ')}) Tj ET`,
        );
    });
    add(
        `0.25 0.3 0.4 rg BT /F1 9 Tf 1 0 0 1 45 ${base + chartHeight + 16} Tm (T in s) Tj ET BT /F1 9 Tf 1 0 0 1 483 ${base - 30} Tm (Length in m) Tj ET`,
    );
    y = base - 39;
    if (mode === 'guided' && assessment) {
        section('Recorded Guided assessment');
        paragraph(
            'This assessment covers the complete six-trial Guided attempt, including any rows omitted from the selected measurement table.',
        );
        line(`Attempt: ${assessment.passed ? 'PASSED' : 'NOT PASSED'}`);
        assessment.measurements.trials.forEach((item) =>
            line(
                `Trial ${item.trial}: reference ${item.referencePeriodS.toFixed(3)} s | deviation ${item.deviationPercent.toFixed(2)}% | ${item.passed ? 'within 5%' : 'exceeds 5%'}`,
                9,
            ),
        );
        assessment.measurements.pairs.forEach((item) =>
            line(
                `Trials ${item.earlierTrial}-${item.laterTrial}: measured ratio ${item.measuredRatio.toFixed(3)} | deviation ${item.deviationPercent.toFixed(2)}% | ${item.passed ? 'within 5%' : 'exceeds 5%'}`,
                9,
            ),
        );
        assessment.conclusions.forEach((item) =>
            line(`${item.id}: ${item.passed ? 'correct conclusion' : 'incorrect conclusion'}`),
        );
    }
    section('Interpretation and limitations');
    paragraph(
        'These records are snapshots of the selected session. No unmeasured observations or student notes have been generated. Different lengths must not be averaged into a single period. Angle independence is an approximation limited to the declared small-angle domain.',
    );
    const objects: string[] = [];
    objects.push('<< /Type /Catalog /Pages 2 0 R >>');
    objects.push(
        `<< /Type /Pages /Kids [${pages.map((_, i) => `${4 + i * 2} 0 R`).join(' ')}] /Count ${pages.length} >>`,
    );
    objects.push('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    pages.forEach((commands, i) => {
        commands.push(
            `0.5 0.55 0.62 rg BT /F1 8 Tf 1 0 0 1 45 30 Tm (PhysiX | Confirmed session records | Page ${i + 1} of ${pages.length}) Tj ET`,
        );
        const content = commands.join('\n');
        objects.push(
            `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${5 + i * 2} 0 R >>`,
        );
        objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    });
    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach((object, i) => {
        offsets.push(pdf.length);
        pdf += `${i + 1} 0 obj\n${object}\nendobj\n`;
    });
    const start = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets
        .slice(1)
        .map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`)
        .join(
            '',
        )}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`;
    return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadPdf(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
