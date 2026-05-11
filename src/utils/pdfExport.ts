import jsPDF from 'jspdf';
import type { UseCaseSession } from '@/types';

export async function exportRequirementsPDF(sessions: UseCaseSession[]) {
  const doc = new jsPDF('p', 'mm', 'a4');
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 18;
  let y = M;

  const ORANGE = [232, 93, 4];

  const ucColors: Record<string, [number, number, number]> = {
    uc1: [59, 130, 246], uc2: [245, 158, 11], uc3: [34, 197, 94],
    uc4: [239, 68, 68], uc5: [139, 92, 246], uc6: [236, 72, 153], uc7: [6, 182, 212],
  };

  // ===== COVER PAGE =====
  doc.setFillColor(10, 10, 10);
  doc.rect(0, 0, W, H, 'F');
  doc.setFillColor(232, 93, 4);
  doc.rect(0, 0, W, 3, 'F');

  // RR Kabel Logo
  doc.setTextColor(232, 93, 4);
  doc.setFontSize(36);
  doc.setFont('helvetica', 'bold');
  doc.text('RR', M, 30);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('KABEL', M + 32, 30);

  doc.setTextColor(0, 168, 181);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('AI Requirements Gathering Report', M + 32, 35);

  y = 65;
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('AI Use Case Requirements', M, y);
  doc.text('Document', M, y + 9);

  doc.setTextColor(160, 160, 160);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }), M, y + 22);

  // Built by
  y += 30;
  doc.setFillColor(22, 22, 22);
  doc.roundedRect(M, y, 140, 14, 2, 2, 'F');
  doc.setTextColor(232, 93, 4);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('Built by Mohit Kumar', M + 8, y + 8);
  doc.setTextColor(100, 100, 100);
  doc.setFont('helvetica', 'normal');
  doc.text('| Microsoft AI Stack', M + 60, y + 8);

  // Stats box
  y += 24;
  doc.setFillColor(16, 16, 16);
  doc.roundedRect(M, y, W - M * 2, 28, 2, 2, 'F');

  const totalQ = sessions.reduce((s, ss) => s + ss.answers.length, 0);
  const totalCost = sessions.reduce((s, ss) => s + ss.calculatedCost, 0);
  const maxTime = Math.max(...sessions.map(s => s.calculatedTimeline));

  // UC count
  doc.setTextColor(232, 93, 4);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(String(sessions.length), M + 15, y + 17);
  doc.setTextColor(160, 160, 160);
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.text('USE CASES', M + 15, y + 24);

  // Questions
  doc.setTextColor(0, 168, 181);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(String(totalQ), M + 80, y + 17);
  doc.setTextColor(160, 160, 160);
  doc.setFontSize(7);
  doc.text('QUESTIONS', M + 80, y + 24);

  // Cost
  doc.setTextColor(34, 197, 94);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('$' + totalCost, M + 145, y + 17);
  doc.setTextColor(160, 160, 160);
  doc.setFontSize(7);
  doc.text('TOTAL COST/MO', M + 145, y + 24);

  // Timeline
  doc.setTextColor(244, 140, 6);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(maxTime + 'd', M + 220, y + 17);
  doc.setTextColor(160, 160, 160);
  doc.setFontSize(7);
  doc.text('MAX TIMELINE', M + 220, y + 24);

  doc.setTextColor(60, 60, 60);
  doc.setFontSize(7);
  doc.text('RR Kabel Confidential | Microsoft AI Stack | Internal Use Only', M, H - 10);

  // ===== DETAIL PAGES =====
  sessions.forEach((session) => {
    doc.addPage();
    const cr = ucColors[session.useCaseId] || ORANGE;
    const r = cr[0], g = cr[1], b = cr[2];

    doc.setFillColor(10, 10, 10);
    doc.rect(0, 0, W, H, 'F');
    doc.setFillColor(r, g, b);
    doc.rect(0, 0, W, 2, 'F');

    // Header
    doc.setTextColor(232, 93, 4);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('RR', M, 9);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text('KABEL', M + 10, 9);
    doc.setTextColor(60, 60, 60);
    doc.text('AI Requirements Report', M + 28, 9);
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(6);
    doc.text('Built by Mohit Kumar', W - M - 40, 9, { align: 'right' });

    y = 22;

    // UC label
    doc.setTextColor(r, g, b);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.text('USE CASE ' + session.useCaseId.replace('uc', ''), M, y);
    y += 5;

    // Name
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(session.useCaseName, M, y);
    y += 8;

    // Estimates bar
    doc.setFillColor(16, 16, 16);
    doc.roundedRect(M, y, W - M * 2, 18, 2, 2, 'F');

    doc.setTextColor(r, g, b);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(session.calculatedTimeline + ' days', M + 10, y + 11);
    doc.setTextColor(160, 160, 160);
    doc.setFontSize(6);
    doc.setFont('helvetica', 'normal');
    doc.text('EST. TIMELINE', M + 10, y + 16);

    doc.setTextColor(232, 93, 4);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('$' + session.calculatedCost + '/mo', M + 80, y + 11);
    doc.setTextColor(160, 160, 160);
    doc.setFontSize(6);
    doc.text('EST. MONTHLY COST', M + 80, y + 16);

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(session.answers.length + ' answers', M + 160, y + 11);

    y += 24;

    // Separator
    doc.setDrawColor(40, 40, 40);
    doc.setLineWidth(0.3);
    doc.line(M, y - 4, W - M, y - 4);

    // Answers
    session.answers.forEach((answer, idx) => {
      if (y > H - M - 15) {
        doc.addPage();
        doc.setFillColor(10, 10, 10);
        doc.rect(0, 0, W, H, 'F');
        doc.setFillColor(r, g, b);
        doc.rect(0, 0, W, 2, 'F');
        y = M + 4;
      }

      // Number circle
      doc.setFillColor(16, 16, 16);
      doc.circle(M + 4, y + 3, 4, 'F');
      doc.setTextColor(answer.skipped ? 100 : r, answer.skipped ? 100 : g, answer.skipped ? 100 : b);
      doc.setFontSize(6);
      doc.setFont('helvetica', 'bold');
      doc.text(String(idx + 1), M + 4, y + 4.5, { align: 'center' });

      // Question
      doc.setTextColor(160, 160, 160);
      doc.setFontSize(7);
      doc.setFont('helvetica', 'normal');
      const qLines = doc.splitTextToSize(answer.question, W - M * 2 - 22);
      doc.text(qLines, M + 14, y);
      y += qLines.length * 3 + 1;

      // Answer
      if (answer.skipped) {
        doc.setTextColor(100, 100, 100);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'italic');
        doc.text('Skipped — not applicable', M + 14, y);
        y += 6;
      } else {
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        const aText = answer.answer.split('||').join(', ');
        const aLines = doc.splitTextToSize(aText, W - M * 2 - 22);
        doc.text(aLines, M + 14, y);
        y += aLines.length * 3.5 + 2;
      }

      y += 4;
      doc.setDrawColor(35, 35, 35);
      doc.setLineWidth(0.2);
      doc.line(M + 14, y - 2, W - M, y - 2);
    });

    // Footer
    doc.setFillColor(10, 10, 10);
    doc.rect(0, H - 10, W, 10, 'F');
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(6);
    doc.setFont('helvetica', 'normal');
    doc.text('RR Kabel AI Workflow Configurator | Microsoft AI Stack | Confidential', M, H - 5);
  });

  doc.save('RRKabel_AI_Requirements_' + new Date().toISOString().split('T')[0] + '.pdf');
}
