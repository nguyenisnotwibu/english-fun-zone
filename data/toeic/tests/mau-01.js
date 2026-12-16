/* ĐỀ MẪU THỬ NGHIỆM (câu tự soạn ngắn, chỉ để thử giao diện) — thay bằng đề thật khi nạp từ Drive. */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.tests['mau-01'] = {
  name: 'Đề mẫu thử nghiệm', durationMin: 2, type: 'sample', fullAudio: '', note: 'Chỉ để thử giao diện.',
  listening: [
    { part: 1, title: 'Part 1 · Photographs', audioSrc: '', instr: 'Chọn câu mô tả đúng.', items: [
      { id: 1, stem: 'Câu mẫu 1', opts: ['A', 'B', 'C', 'D'], ans: 0, exp: 'Đáp án A (câu mẫu).' },
      { id: 2, stem: 'Câu mẫu 2', opts: ['A', 'B', 'C', 'D'], ans: 2, exp: 'Đáp án C (câu mẫu).' }
    ] }
  ],
  reading: [
    { part: 5, title: 'Part 5 · Incomplete Sentences', instr: 'Chọn từ phù hợp.', items: [
      { id: 101, stem: 'The manager asked everyone to submit the report ____ Friday.', opts: ['by', 'at', 'on top', 'during'], ans: 0, exp: 'by + mốc thời gian: hạn chót.' },
      { id: 102, stem: 'Ms. Lee is responsible ____ training new staff.', opts: ['to', 'for', 'with', 'in'], ans: 1, exp: 'be responsible for.' }
    ] }
  ]
};
