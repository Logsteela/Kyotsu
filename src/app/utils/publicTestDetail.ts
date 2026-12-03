import { testDatabase } from '@/app/data/testDatabase';

const visiblePdfs = new Set(testDatabase.map(record => record.questionPdf).filter(Boolean));

export function isPublishedTestPdf(questionPdf: string): boolean {
  return visiblePdfs.has(questionPdf);
}
