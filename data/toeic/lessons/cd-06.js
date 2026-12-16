/* Chuyên đề 6 — Đại từ & sở hữu (bản nháp AI, chờ thầy duyệt). */
window.TOEIC_DATA = window.TOEIC_DATA || { library: [], tests: {}, lessons: {}, vocab: {}, sw: {} };
window.TOEIC_DATA.lessons['cd-06'] = {
  id: 'cd-06',
  title: 'Chuyên đề 6: Đại từ & sở hữu',
  source: 'ban-nhap-ai',
  tabs: {
    knowledge: [
      { text: "Dấu hiệu: Bốn lựa chọn là các dạng khác nhau của cùng một ngôi đại từ (ví dụ: they, them, their, themselves hoặc it, its, itself, it's). Khi gặp dạng này trong Part 5, hãy nhìn từ đứng ngay trước và ngay sau chỗ trống để xác định chức năng ngữ pháp. Ví dụ: They approved the budget yesterday, and the director thanked them for their effort." },
      { text: "Quy tắc: Đại từ nhân xưng chủ ngữ (I, you, we, they, he, she, it) đứng đầu mệnh đề làm chủ ngữ cho động từ chia thì; đại từ tân ngữ (me, you, us, them, him, her, it) đứng ngay sau ngoại động từ hoặc giới từ. Ví dụ: Ms. Sato reviewed the invoice before she sent it to us." },
      { text: "Quy tắc: Tính từ sở hữu (my, our, your, their, his, her, its) bắt buộc phải có danh từ hoặc cụm danh từ đi sau; ngược lại, đại từ sở hữu (mine, ours, yours, theirs, his, hers) đứng độc lập để thay cho cả cụm tính từ sở hữu + danh từ đã nhắc trước đó. Ví dụ: Our booth is near the main entrance, while theirs is next to the seminar hall." },
      { text: "Quy tắc: Đại từ phản thân (myself, yourself, ourselves, themselves, himself, herself, itself) dùng làm tân ngữ khi chủ ngữ và tân ngữ là cùng một đối tượng, hoặc dùng để nhấn mạnh cho chủ ngữ (thường đứng cuối mệnh đề hoặc trong cụm by + đại từ phản thân nghĩa là tự làm một mình). Ví dụ: The hotel manager inspected the banquet room himself before the guests arrived." },
      { text: "Vì sao sai: Lỗi phổ biến là đặt tính từ sở hữu đứng trơ trọi trước giới từ/động từ mà không có danh từ theo sau, hoặc dùng đại từ phản thân/tân ngữ làm chủ ngữ cho động từ chia thì. Ví dụ: Không viết Please contact Mr. Kim or myself; câu chuẩn TOEIC là Please contact Mr. Kim or me regarding the shipment." },
      { text: "Bẫy TOEIC: Rất dễ nhầm its (tính từ sở hữu: của nó) với it's (viết tắt của it is hoặc it has), cũng như nhầm their với there/they're. Ngoài ra, khi sau chỗ trống là cụm Tính từ + Danh từ (như ------- quarterly report), chỗ trống vẫn cần tính từ sở hữu để bổ nghĩa cho danh từ chính phía cuối cụm. Ví dụ: The airline updated its baggage policy last month." },
      { text: "Mẹo nhớ: Công thức chốt đáp án nhanh: Trước động từ chia thì chọn Chủ ngữ; Sau động từ/giới từ (không có danh từ đi sau) chọn Tân ngữ (hoặc Phản thân nếu trùng với chủ ngữ); Trước danh từ hoặc cụm danh từ chọn Tính từ sở hữu; Sau giới từ by mang nghĩa tự lực chọn Đại từ phản thân. Ví dụ: The interns organized the welcome reception by themselves." }
    ],
    vocab: [
      ["on behalf of", "thay mặt cho", "Office"],
      ["by oneself", "tự mình làm (không ai hỗ trợ)", "Workplace"],
      ["of one's own", "của riêng ai đó", "General Business"],
      ["update its policy", "cập nhật chính sách của công ty", "Corporate"],
      ["submit their expenses", "nộp báo cáo chi phí của họ", "Finance"],
      ["contact us directly", "liên hệ trực tiếp với chúng tôi", "Customer Service"],
      ["introduce oneself", "tự giới thiệu bản thân", "HR"],
      ["renew our contract", "gia hạn hợp đồng của chúng ta", "Contracts"],
      ["assist them with", "hỗ trợ họ về việc gì", "Workplace"],
      ["his replacement", "người thay thế anh ấy", "HR"],
      ["take pride in our work", "tự hào về công việc của chúng ta", "Corporate"],
      ["familiarize yourself with", "tự làm quen với (quy trình, tài liệu)", "Training"]
    ].map(function (w, i) { return { id: 'cd06-v' + (i + 1), en: w[0], ipa: '', pos: 'phrase', vi: w[1], topic: w[2], level: '250+' }; }),
    exercise: [
      {
        id: 1,
        stem: "Novatech Industries highlighted strong overseas sales in ------- quarterly financial report.",
        opts: ["it", "its", "itself", "it's"],
        ans: 1,
        exp: "Dấu hiệu: Sau giới từ in là cụm danh từ quarterly financial report (Adj + Adj + Noun). Quy tắc: Trước cụm danh từ cần tính từ sở hữu its để chỉ báo cáo tài chính hằng quý của Novatech Industries. Bẫy: it's là viết tắt của it is/it has nên không thể đứng sau giới từ in; it và itself không bổ nghĩa được cho danh từ."
      },
      {
        id: 2,
        stem: "Ms. Lindqvist thanked ------- for completing the warehouse audit ahead of schedule.",
        opts: ["they", "their", "theirs", "them"],
        ans: 3,
        exp: "Dấu hiệu: Chỗ trống đứng ngay sau ngoại động từ thanked và trước giới từ for. Quy tắc: Sau ngoại động từ cần đại từ tân ngữ them làm tân ngữ trực tiếp. Bẫy: their không có danh từ theo sau; they là chủ ngữ; theirs không có danh từ sở hữu nào được nhắc trước đó để thay thế."
      },
      {
        id: 3,
        stem: "Although ------- joined the logistics department only three months ago, Mr. Morales already manages international shipments.",
        opts: ["he", "him", "his", "himself"],
        ans: 0,
        exp: "Dấu hiệu: Chỗ trống đứng sau liên từ Although và đứng ngay trước động từ chia thì joined. Quy tắc: Vị trí làm chủ ngữ của mệnh đề phụ bắt buộc dùng đại từ nhân xưng chủ ngữ he (thay cho Mr. Morales). Bẫy: him, his và himself không thể đứng một mình làm chủ ngữ chỉ người cho động từ joined."
      },
      {
        id: 4,
        stem: "Because the IT technician was unavailable, Ms. Chen configured the new office printer by -------.",
        opts: ["she", "her", "herself", "hers"],
        ans: 2,
        exp: "Dấu hiệu: Cụm by ------- ở cuối câu với chủ ngữ là Ms. Chen. Quy tắc: Cấu trúc by + đại từ phản thân (by herself) mang nghĩa tự mình làm mà không có sự trợ giúp. Bẫy: Sau by không dùng đại từ chủ ngữ she; dùng her sai quy chiếu với chủ ngữ Ms. Chen trong câu chủ động; hers không phù hợp ngữ pháp."
      },
      {
        id: 5,
        stem: "While our exhibition booth is located near the main registration desk, ------- is right beside the central auditorium.",
        opts: ["they", "them", "their", "theirs"],
        ans: 3,
        exp: "Dấu hiệu: Chỗ trống làm chủ ngữ của động từ số ít is ở mệnh đề sau và đối chiếu với our exhibition booth ở mệnh đề trước. Quy tắc: Cần đại từ sở hữu theirs (= their exhibition booth, danh từ số ít nên đi với is). Bẫy: their thiếu danh từ theo sau; they và them là số nhiều nên không thể đi với động từ số ít is."
      },
      {
        id: 6,
        stem: "All newly hired safety inspectors must familiarize ------- with the factory emergency procedures during orientation.",
        opts: ["themselves", "they", "their", "theirs"],
        ans: 0,
        exp: "Dấu hiệu: Ngoại động từ familiarize đứng trước chỗ trống và giới từ with đứng sau, chủ ngữ là All newly hired safety inspectors. Quy tắc: Cấu trúc familiarize oneself with something đòi hỏi đại từ phản thân themselves vì đối tượng tự làm quen trùng với chủ ngữ số nhiều. Bẫy: they là chủ ngữ; their thiếu danh từ; theirs không có tiền ngữ sở hữu."
      },
      {
        id: 7,
        stem: "The human resources director praised the interns for ------- thorough preparation ahead of the client seminar.",
        opts: ["they", "them", "their", "themselves"],
        ans: 2,
        exp: "Dấu hiệu: Sau giới từ for là cụm danh từ thorough preparation (Adj + Noun). Quy tắc: Đứng trước cụm tính từ + danh từ cần tính từ sở hữu their (sự chuẩn bị kỹ lưỡng của họ). Bẫy: Thấy giới từ for mà vội chọn tân ngữ them là sai vì phía sau vẫn còn cụm danh từ thorough preparation."
      },
      {
        id: 8,
        stem: "Rather than delegating the task, Chief Financial Officer Marcus Vance reviewed every line of the merger contract -------.",
        opts: ["he", "himself", "him", "his"],
        ans: 1,
        exp: "Dấu hiệu: Mệnh đề chính đã đủ Chủ ngữ (Marcus Vance), Động từ (reviewed) và Tân ngữ (every line of the merger contract). Quy tắc: Khi câu đã hoàn chỉnh cấu trúc, ta dùng đại từ phản thân himself ở cuối câu để nhấn mạnh chính đích thân chủ ngữ thực hiện hành động. Bẫy: he, him và his không thể đứng bổ sung sau một tân ngữ hoàn chỉnh."
      }
    ]
  }
};
