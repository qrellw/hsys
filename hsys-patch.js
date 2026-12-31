(function () {
  'use strict';
  if (typeof STUDY_DATA === 'undefined' || !Array.isArray(STUDY_DATA.subjects)) return;

  const REMOVED_IDS = new Set(['b-insulin']);
  const hsys = STUDY_DATA.subjects.find((s) => s && s.id === 'hsys');
  if (!hsys) return;

  hsys.lessons = (hsys.lessons || []).filter((l) => l && !REMOVED_IDS.has(l.id));
  hsys.flashcards = (hsys.flashcards || []).filter((f) => f && !REMOVED_IDS.has(f.lessonId));

  const poly = hsys.lessons.find((l) => l && l.id === 'b-polysaccharide');
  if (poly && Array.isArray(poly.sections)) {
    poly.sections = poly.sections.filter(
      (sec) => !(sec && sec.title === 'Hồ hóa, thoái hóa và tinh bột kháng')
    );
  }

  (hsys.exams || []).forEach((e) => {
    (e.questions || []).forEach((q) => {
      if (Array.isArray(q.lessonIds)) {
        q.lessonIds = q.lessonIds.filter((id) => !REMOVED_IDS.has(id));
      }
    });
  });
})();
