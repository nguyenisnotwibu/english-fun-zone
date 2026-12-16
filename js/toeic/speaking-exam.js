/* Máy trạng thái thi thật Speaking: prep → answer → câu kế; một chiều, không quay lại. Gọi tick() định kỳ (đồng hồ thật hoặc giả). */
(function (g) {
  function run(tasks, deps) {
    var r = { tasks: tasks, q: 1, phase: tasks.length ? 'prep' : 'done', recordings: {}, phaseStart: deps.now(), onChange: null };
    function change() { if (r.onChange) r.onChange(r); }
    function cur() { return tasks[r.q - 1]; }
    function enter(phase, at) {
      r.phase = phase; r.phaseStart = at;
      if (phase === 'answer') r.recordings[cur().id] = deps.record(cur());
    }
    r.tick = function () {
      var now = deps.now(), moved = false;
      while (r.phase !== 'done') {
        var t = cur(), len = (r.phase === 'prep' ? t.prepSec : t.answerSec) * 1000, end = r.phaseStart + len;
        if (now < end) break;
        moved = true;
        if (r.phase === 'prep') enter('answer', end);
        else if (r.q >= tasks.length) { r.phase = 'done'; }
        else { r.q++; r.phase = 'prep'; r.phaseStart = end; }
      }
      if (moved) change();
    };
    r.skipGroup = function (isSameGroup) { /* "Next Skill": nhảy sang nhóm kế, dùng khi UI xác nhận */
      while (r.phase !== 'done' && isSameGroup(cur())) { if (r.q >= tasks.length) { r.phase = 'done'; break; } r.q++; }
      if (r.phase !== 'done') { r.phase = 'prep'; r.phaseStart = deps.now(); } change();
    };
    return r;
  }
  var api = { run: run };
  g.TOEIC = g.TOEIC || {};
  g.TOEIC.speakingExam = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
