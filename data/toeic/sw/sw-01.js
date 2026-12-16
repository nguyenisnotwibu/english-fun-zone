// Lưu ý: thời lượng (prepSec, answerSec, groupSec, readSec) theo định dạng TOEIC S&W công khai; CHƯA được xác nhận.
window.TOEIC_DATA = window.TOEIC_DATA || {library:[],tests:{},lessons:{},vocab:{},sw:{}};
window.TOEIC_DATA.sw['sw-01'] = {
  name: "Speaking–Writing Test 01",
  tasks: [
    {
      id: "s1",
      kind: "speaking",
      no: 1,
      type: "Read a text aloud",
      group: "Speaking - Part 1 (Câu 1-2)",
      prompt: "Welcome to the Willowbrook Botanical Conservatory. Please remember to stay on the paved walking paths at all times so our delicate plants remain protected. Guided tours of the tropical greenhouse depart from the main courtyard every hour. Before leaving, feel free to visit our gift shop for seasonal seeds, gardening guides, and handmade pots.",
      prepSec: 45,
      answerSec: 45,
      sample: "Welcome to the Willowbrook Botanical Conservatory. Please remember to stay on the paved walking paths at all times so our delicate plants remain protected. Guided tours of the tropical greenhouse depart from the main courtyard every hour. Before leaving, feel free to visit our gift shop for seasonal seeds, gardening guides, and handmade pots."
    },
    {
      id: "s2",
      kind: "speaking",
      no: 2,
      type: "Read a text aloud",
      group: "Speaking - Part 1 (Câu 1-2)",
      prompt: "Are you looking for an easier way to prepare healthy meals after a busy workday? Try FreshCrate, our weekly meal delivery service. Every Monday, we bring fresh vegetables, measured spices, and simple recipe cards straight to your door. Sign up online this week to receive twenty percent off your first three boxes.",
      prepSec: 45,
      answerSec: 45,
      sample: "Are you looking for an easier way to prepare healthy meals after a busy workday? Try FreshCrate, our weekly meal delivery service. Every Monday, we bring fresh vegetables, measured spices, and simple recipe cards straight to your door. Sign up online this week to receive twenty percent off your first three boxes."
    },
    {
      id: "s3",
      kind: "speaking",
      no: 3,
      type: "Describe a picture",
      group: "Speaking - Part 2 (Câu 3-4)",
      prompt: "Describe the picture in as much detail as you can.",
      picture: "Trong một tiệm sửa xe đạp nhỏ, một người đàn ông mặc tạp dề xanh đang bơm lốp xe đạp màu đỏ ở giữa phòng. Bên trái anh ấy là giá treo nhiều dụng cụ sửa chữa trên tường, phía sau có cửa sổ kính nhìn ra vỉa hè nhiều cây xanh.",
      prepSec: 45,
      answerSec: 30,
      sample: "This picture shows a man working inside a small bicycle repair shop. In the center, he is wearing a blue apron and pumping air into the tire of a red bicycle. On the wall to the left, various tools are hanging neatly on a rack. Through the window in the background, trees line the sidewalk."
    },
    {
      id: "s4",
      kind: "speaking",
      no: 4,
      type: "Describe a picture",
      group: "Speaking - Part 2 (Câu 3-4)",
      prompt: "Describe the picture in as much detail as you can.",
      picture: "Trên sân thượng của một tòa nhà văn phòng vào ban ngày, hai phụ nữ và một người đàn ông đang ngồi quanh chiếc bàn gỗ tròn uống cà phê và trò chuyện. Trên bàn có ba cốc sứ và một chậu cây nhỏ, xung quanh sân thượng đặt nhiều bồn cây cảnh.",
      prepSec: 45,
      answerSec: 30,
      sample: "This picture was taken on the rooftop terrace of an office building during the day. Two women and a man are sitting around a round wooden table, drinking coffee and chatting cheerfully. Three ceramic mugs and a small potted plant rest on the table, while larger planters decorate the terrace."
    },
    {
      id: "s5",
      kind: "speaking",
      no: 5,
      type: "Respond to questions",
      group: "Speaking - Part 3 (Câu 5-7)",
      prompt: "Respond to the question as completely as you can.",
      questions: [
        "How often do you make a list of tasks for your day, and what tool do you usually use?"
      ],
      prepSec: 3,
      answerSec: 15,
      sample: "I write a daily task list almost every morning before starting work. I usually use a simple notes application on my smartphone because it is always with me and easy to update."
    },
    {
      id: "s6",
      kind: "speaking",
      no: 6,
      type: "Respond to questions",
      group: "Speaking - Part 3 (Câu 5-7)",
      prompt: "Respond to the question as completely as you can.",
      questions: [
        "When is the best time of day for you to plan your upcoming schedule, and why?"
      ],
      prepSec: 3,
      answerSec: 15,
      sample: "For me, right before going to bed is the best time to plan ahead. Reviewing my appointments the night before helps me relax and start the next morning without feeling rushed."
    },
    {
      id: "s7",
      kind: "speaking",
      no: 7,
      type: "Respond to questions",
      group: "Speaking - Part 3 (Câu 5-7)",
      prompt: "Respond to the question as completely as you can.",
      questions: [
        "Do you think digital calendar apps are better than paper notebooks for managing a busy schedule?"
      ],
      prepSec: 3,
      answerSec: 30,
      sample: "Yes, I think digital calendar apps are much more practical for managing a busy schedule. First, they send automatic reminders before meetings or deadlines, so you are far less likely to forget an important event. In addition, you can easily share schedules with coworkers or family members whenever plans change."
    },
    {
      id: "s8",
      kind: "speaking",
      no: 8,
      type: "Respond to questions using information provided",
      group: "Speaking - Part 4 (Câu 8-10)",
      prompt: "Look at the information and respond to the question.",
      info: "Oakridge Culinary Studio - Saturday Hands-On Cooking Classes\nDate: Saturday, October 17\nLocation: Kitchen Studio B, Oakridge Plaza (Level 2)\nRegistration Fee: $45 per class | $80 for any two classes (ingredients included)\n\nClass Schedule:\n- 09:30 AM - 11:30 AM: Artisan Bread Making (Beginner Level)\n- 01:00 PM - 03:00 PM: Fresh Pasta & Sauces (Intermediate Level)\n- 03:30 PM - 05:30 PM: Classic Fruit Tarts (Beginner Level)\n- 06:00 PM - 08:00 PM: Plant-Based Dinner Bowls (All Levels) [FULL - Waitlist Only]\n\nNote: Aprons and utensils are provided. Participants must register online by Thursday, October 15.",
      questions: [
        "Where will the Saturday cooking classes take place, and how much does it cost to take two classes?"
      ],
      readSec: 45,
      prepSec: 3,
      answerSec: 15,
      sample: "The Saturday cooking classes will be held in Kitchen Studio B on Level 2 of Oakridge Plaza. If you register for any two classes, the discounted fee is eighty dollars, which includes all ingredients."
    },
    {
      id: "s9",
      kind: "speaking",
      no: 9,
      type: "Respond to questions using information provided",
      group: "Speaking - Part 4 (Câu 8-10)",
      prompt: "Look at the information and respond to the question.",
      info: "Oakridge Culinary Studio - Saturday Hands-On Cooking Classes\nDate: Saturday, October 17\nLocation: Kitchen Studio B, Oakridge Plaza (Level 2)\nRegistration Fee: $45 per class | $80 for any two classes (ingredients included)\n\nClass Schedule:\n- 09:30 AM - 11:30 AM: Artisan Bread Making (Beginner Level)\n- 01:00 PM - 03:00 PM: Fresh Pasta & Sauces (Intermediate Level)\n- 03:30 PM - 05:30 PM: Classic Fruit Tarts (Beginner Level)\n- 06:00 PM - 08:00 PM: Plant-Based Dinner Bowls (All Levels) [FULL - Waitlist Only]\n\nNote: Aprons and utensils are provided. Participants must register online by Thursday, October 15.",
      questions: [
        "I would like to sign up right now for the evening class on Plant-Based Dinner Bowls. Is space still available, and do I need to bring my own apron?"
      ],
      prepSec: 3,
      answerSec: 15,
      sample: "Actually, the six o'clock Plant-Based Dinner Bowls class is already full, so you can only join the waitlist for that session. However, if you attend any class, you do not need to bring an apron because aprons and utensils are provided."
    },
    {
      id: "s10",
      kind: "speaking",
      no: 10,
      type: "Respond to questions using information provided",
      group: "Speaking - Part 4 (Câu 8-10)",
      prompt: "Look at the information and respond to the question.",
      info: "Oakridge Culinary Studio - Saturday Hands-On Cooking Classes\nDate: Saturday, October 17\nLocation: Kitchen Studio B, Oakridge Plaza (Level 2)\nRegistration Fee: $45 per class | $80 for any two classes (ingredients included)\n\nClass Schedule:\n- 09:30 AM - 11:30 AM: Artisan Bread Making (Beginner Level)\n- 01:00 PM - 03:00 PM: Fresh Pasta & Sauces (Intermediate Level)\n- 03:30 PM - 05:30 PM: Classic Fruit Tarts (Beginner Level)\n- 06:00 PM - 08:00 PM: Plant-Based Dinner Bowls (All Levels) [FULL - Waitlist Only]\n\nNote: Aprons and utensils are provided. Participants must register online by Thursday, October 15.",
      questions: [
        "I am a complete beginner and can come anytime before six in the evening. Could you tell me all the beginner classes offered and remind me of the registration deadline?"
      ],
      prepSec: 3,
      answerSec: 30,
      sample: "There are two beginner classes available before six in the evening on Saturday, October 17. The first is Artisan Bread Making from 9:30 to 11:30 in the morning, and the second is Classic Fruit Tarts from 3:30 to 5:30 in the afternoon. Please make sure to complete your registration online by Thursday, October 15."
    },
    {
      id: "s11",
      kind: "speaking",
      no: 11,
      type: "Express an opinion",
      group: "Speaking - Part 5 (Câu 11)",
      prompt: "Some companies encourage employees to rotate between different departments for a few weeks during their first year. Do you think this is a good idea? Give specific reasons and examples to support your opinion.",
      prepSec: 45,
      answerSec: 60,
      sample: "In my opinion, allowing new employees to rotate across different departments during their first year is an excellent idea. First, it helps staff members understand how the entire company operates rather than focusing only on their own daily tasks. When people see the challenges other teams face, communication across the workplace becomes much smoother. For example, at my previous company, newly hired marketing staff spent two weeks assisting the customer support desk. By listening directly to customer questions, they created much clearer product guides later on. Therefore, short department rotations build stronger teamwork and help new hires contribute more effectively."
    },
    {
      id: "w1",
      kind: "writing",
      no: 1,
      type: "Write a sentence based on a picture",
      group: "Writing - Part 1 (Câu 1-5)",
      prompt: "Write one sentence based on the picture. Use the two words or phrases given.",
      keywords: [
        "arrange",
        "counter"
      ],
      picture: "Một nhân viên tiệm bánh đội mũ trắng đang xếp những chiếc bánh sừng bò mới nướng lên khay trên quầy kính trưng bày.",
      prepSec: 0,
      answerSec: 0,
      groupSec: 480,
      sample: "The bakery worker is starting to arrange fresh croissants on a tray behind the glass counter."
    },
    {
      id: "w2",
      kind: "writing",
      no: 2,
      type: "Write a sentence based on a picture",
      group: "Writing - Part 1 (Câu 1-5)",
      prompt: "Write one sentence based on the picture. Use the two words or phrases given.",
      keywords: [
        "suitcase",
        "before"
      ],
      picture: "Tại sảnh nhà ga, một phụ nữ mặc áo khoác dài đang kéo vali màu bạc và kiểm tra điện thoại trước khi đi qua cổng soát vé.",
      prepSec: 0,
      answerSec: 0,
      groupSec: 0,
      sample: "A woman pulling a silver suitcase is checking her phone before walking through the ticket gate."
    },
    {
      id: "w3",
      kind: "writing",
      no: 3,
      type: "Write a sentence based on a picture",
      group: "Writing - Part 1 (Câu 1-5)",
      prompt: "Write one sentence based on the picture. Use the two words or phrases given.",
      keywords: [
        "projector",
        "so that"
      ],
      picture: "Trong phòng họp, một nhân viên văn phòng đang điều chỉnh máy chiếu trên bàn họp để mọi người nhìn rõ biểu đồ trên màn chiếu.",
      prepSec: 0,
      answerSec: 0,
      groupSec: 0,
      sample: "An office worker is adjusting the projector on the conference table so that everyone can read the chart clearly."
    },
    {
      id: "w4",
      kind: "writing",
      no: 4,
      type: "Write a sentence based on a picture",
      group: "Writing - Part 1 (Câu 1-5)",
      prompt: "Write one sentence based on the picture. Use the two words or phrases given.",
      keywords: [
        "bench",
        "next to"
      ],
      picture: "Trong công viên buổi sáng, một người đàn ông ngồi buộc dây giày chạy bộ trên chiếc ghế gỗ dài bên cạnh chiếc xe đạp đang dựng.",
      prepSec: 0,
      answerSec: 0,
      groupSec: 0,
      sample: "A man is tying his running shoes on a wooden bench next to his parked bicycle in the park."
    },
    {
      id: "w5",
      kind: "writing",
      no: 5,
      type: "Write a sentence based on a picture",
      group: "Writing - Part 1 (Câu 1-5)",
      prompt: "Write one sentence based on the picture. Use the two words or phrases given.",
      keywords: [
        "deliver",
        "although"
      ],
      picture: "Dù trời đang mưa lớn trên phố, một nhân viên giao hàng mặc áo mưa vàng vẫn bê thùng hàng cẩn thận đến cửa một cửa tiệm.",
      prepSec: 0,
      answerSec: 0,
      groupSec: 0,
      sample: "The courier in a yellow raincoat continues to deliver packages to the shop entrance although it is raining heavily."
    },
    {
      id: "w6",
      kind: "writing",
      no: 6,
      type: "Respond to a written request",
      group: "Writing - Part 2 (Câu 6-7)",
      prompt: "From: Clara B., Crestview Design\nTo: ClearPrint Rentals\nSubject: Printer Lease Inquiry\n\nDear Support Team,\nOur design studio is moving into a larger office next month, and we want to lease two color printers from your company. Before choosing a plan, please tell us about your monthly rental rates and whether routine maintenance is included. Also, how soon after signing a contract can the machines be delivered to our new office?\nSincerely,\nClara B.\n\nDirections: Reply from ClearPrint. Explain rental rates, describe maintenance coverage, and confirm delivery timing.",
      prepSec: 0,
      answerSec: 0,
      groupSec: 600,
      sample: "Subject: Re: Printer Lease Inquiry\n\nDear Clara,\n\nThank you for contacting ClearPrint Rentals, and congratulations on your upcoming office move. We would be delighted to provide two color printers for your design studio.\n\nFirst, our standard color printer plan costs $120 per machine each month, and we offer a ten percent discount when you lease two units. Second, routine maintenance is fully included at no additional cost. Our technicians perform quarterly inspections, and replacement toner cartridges are also covered.\n\nFinally, after you sign the contract, we can deliver and set up both machines within three business days. Please let us know your target move date so we can reserve your equipment in advance.\n\nBest regards,\nEvan R.\nAccount Specialist, ClearPrint Rentals"
    },
    {
      id: "w7",
      kind: "writing",
      no: 7,
      type: "Respond to a written request",
      group: "Writing - Part 2 (Câu 6-7)",
      prompt: "From: Sonia K., Human Resources\nTo: All Staff\nSubject: Community Volunteer Day\n\nDear Colleagues,\nNext Friday, May 14, our company will hold its annual Community Volunteer Day at Riverside Park and the local food bank. Employees who wish to join should reply by Tuesday afternoon. Please tell us which site you prefer, whether you need transportation on the company shuttle, and one suggestion for providing lunch to our volunteer teams.\nBest regards,\nSonia K.\n\nDirections: Reply as an employee. Address all three items requested in the email.",
      prepSec: 0,
      answerSec: 0,
      groupSec: 600,
      sample: "Subject: Re: Community Volunteer Day\n\nDear Sonia,\n\nThank you for organizing our upcoming Community Volunteer Day. I am excited to take part in the event next Friday, May 14.\n\nFirst, I would like to join the team at the local food bank because I helped sort donations there last autumn and found the experience very meaningful. Second, please reserve one seat for me on the company shuttle, since my car will be at the repair shop that day.\n\nFinally, for lunch, I recommend ordering boxed sandwich meals from Harvest Deli. They provide vegetarian and regular options at affordable group rates, and individual boxes are easy to deliver to both sites.\n\nCould you also confirm the shuttle departure time?\n\nSincerely,\nLucas M.\nAccounting Department"
    },
    {
      id: "w8",
      kind: "writing",
      no: 8,
      type: "Write an opinion essay",
      group: "Writing - Part 3 (Câu 8)",
      prompt: "Many organizations are replacing annual performance reviews with brief monthly feedback meetings between managers and employees. Do you think monthly feedback meetings are more effective than annual reviews? State your opinion clearly and support it with specific reasons and examples.",
      prepSec: 0,
      answerSec: 0,
      groupSec: 1800,
      sample: "In many modern workplaces, companies are shifting away from formal yearly evaluations and adopting brief monthly feedback sessions instead. I strongly believe that holding monthly meetings between managers and staff members is far more effective than conducting reviews only once a year because frequent discussions solve problems early and support steady professional growth.\n\nFirst of all, regular conversations allow supervisors and employees to address workplace challenges before they turn into serious mistakes. Under an annual review system, a worker might repeat an inefficient habit for several months without realizing anything is wrong. By contrast, a short monthly meeting provides timely guidance while current projects are still active. For instance, when I joined a logistics firm two years ago, my supervisor met with me on the first Monday of every month. During our second session, she showed me a faster way to organize shipping records, which immediately saved me three hours every week.\n\nFurthermore, monthly feedback sessions make performance evaluations fairer and more motivating. When reviews happen only in December, managers naturally remember recent achievements or errors while overlooking contributions made earlier in the year. Ongoing meetings ensure that progress across every quarter is recognized accurately. They also give employees a comfortable chance to request training as business priorities change. For example, a colleague in my department used her monthly meeting to request presentation training, which soon helped her lead client meetings confidently.\n\nIn conclusion, brief monthly feedback meetings clearly outperform traditional annual reviews. By offering timely coaching, recognizing consistent effort fairly, and encouraging open dialogue, frequent discussions help both employees and organizations succeed. Companies that invest a little time each month gain stronger trust and higher productivity."
    }
  ]
};
