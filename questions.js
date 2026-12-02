const questions = [
  {
    kind: "reflection",
    ms: {
      title: "Pilihan Anda",
      prompt: "Jika anda ialah presiden kelab, apakah tindakan yang akan anda ambil?",
      options: [
        "Kekalkan keputusan majoriti untuk memastikan kelancaran program.",
        "Bahagikan masa dan bajet secara sama rata kepada setiap kumpulan budaya.",
        "Susun semula program melalui rundingan berdasarkan keperluan dan kemampuan."
      ]
    },
    zh: {
      title: "你的选择",
      prompt: "如果你是该社团的主席，你会怎么做？",
      options: [
        "维持多数人的决定，确保活动顺利进行。",
        "将时间和经费平均分配给各个文化群体。",
        "与各方协商，根据实际需要和可用资源重新安排节目。"
      ]
    }
  },
  {
    kind: "reflection",
    ms: {
      title: "Keutamaan Nilai",
      prompt: "Apakah nilai utama yang mempengaruhi pilihan anda?",
      options: ["Keadilan", "Hormat-menghormati", "Tanggungjawab"]
    },
    zh: {
      title: "你重视的价值",
      prompt: "哪个价值观最影响你的选择？",
      options: ["公正", "相互尊重", "责任"]
    }
  },
  {
    kind: "writing",
    ms: { title: "Justifikasi Pilihan", prompt: "Mengapakah anda memilih tindakan tersebut? Nyatakan alasan anda dalam satu ayat sahaja." },
    zh: { title: "说明理由", prompt: "你为什么选择这个做法？请用一句话说明。" }
  },
  {
    kind: "quiz", answer: 1,
    ms: {
      title: "Apakah maksud keadilan sosial?",
      options: [
        "Kebebasan untuk mengutamakan kumpulan sendiri.",
        "Layanan yang adil dan peluang semua orang untuk mengambil bahagian.",
        "Hak membuat keputusan berdasarkan undi majoriti dalam setiap keadaan."
      ],
      explanation: "Keadilan sosial menekankan layanan dan akses yang adil, serta usaha menghapuskan halangan kepada penyertaan."
    },
    zh: {
      title: "什么是社会公正？",
      options: ["可以优先照顾自己所属的群体。", "每个人都得到公平对待，并有机会参与。", "在任何情况下都由多数票决定。"],
      explanation: "社会公正强调公平待遇和机会，并努力消除妨碍人们参与的障碍。"
    }
  },
  {
    kind: "quiz", answer: 2,
    ms: {
      title: "Manakah contoh ekuiti?",
      prompt: "Fikirkan perbezaan antara ekuiti dan kesamarataan.",
      options: [
        "Berikan jumlah bahan yang sama kepada setiap peserta.",
        "Gunakan satu format pembelajaran untuk semua peserta.",
        "Sediakan bahan dalam format yang boleh diakses oleh peserta yang memerlukannya."
      ],
      explanation: "Ekuiti menyediakan sokongan mengikut keperluan supaya semua orang mendapat peluang yang adil untuk mengambil bahagian."
    },
    zh: {
      title: "哪一项体现了公平（equity）？",
      prompt: "想一想公平（equity）与平等（equality）的区别。",
      options: ["给每位参与者相同数量的材料。", "为所有参与者提供同一种学习形式。", "为有需要的参与者提供无障碍格式的材料。"],
      explanation: "公平会根据不同需要提供支持，使每个人都有参与的机会。"
    }
  },
  {
    kind: "quiz", answer: 0,
    ms: {
      title: "Bagaimanakah kelab boleh mengamalkan keterangkuman?",
      options: [
        "Jemput kumpulan yang kurang diwakili untuk menyumbang idea dan terlibat dalam perancangan.",
        "Jemput semua kumpulan untuk hadir selepas program selesai dirancang.",
        "Minta kumpulan teramai menilai keperluan kumpulan lain."
      ],
      explanation: "Keterangkuman bermakna memberi ruang kepada orang yang kurang diwakili untuk menyuarakan pandangan dan mengambil bahagian."
    },
    zh: {
      title: "社团可以怎样促进包容？",
      options: ["邀请代表性较低的群体提出想法，并参与策划。", "等活动策划完毕后，再邀请所有群体出席。", "让人数最多的群体评估其他群体的需求。"],
      explanation: "包容意味着为代表性较低的人群提供表达意见和参与的机会。"
    }
  },
  {
    kind: "quiz", answer: 1,
    ms: {
      title: "Apakah tanggungjawab kita terhadap hak orang lain?",
      options: [
        "Menghormati hak orang yang bersetuju dengan kita.",
        "Menghormati hak semua orang dan membantah layanan diskriminasi.",
        "Menyerahkan soal hak kepada kumpulan yang paling ramai."
      ],
      explanation: "Keadilan sosial melibatkan tanggungjawab untuk menghormati hak orang lain dan menangani layanan yang tidak adil."
    },
    zh: {
      title: "我们对他人的权利负有什么责任？",
      options: ["尊重同意我们观点的人的权利。", "尊重所有人的权利，并反对歧视。", "把涉及权利的决定交给人数最多的群体。"],
      explanation: "社会公正包括尊重他人权利，以及面对不公平待遇时采取行动。"
    }
  },
  {
    kind: "quiz", answer: 2,
    ms: {
      title: "Apakah contoh menghapuskan halangan kepada penyertaan?",
      prompt: "Dewan program tidak boleh dimasuki oleh pengguna kerusi roda.",
      options: [
        "Beritahu peserta tentang tangga di pintu masuk.",
        "Tawarkan rakaman kepada peserta yang tidak boleh masuk.",
        "Pilih lokasi yang boleh diakses oleh pengguna kerusi roda."
      ],
      explanation: "Menukar lokasi menghapuskan halangan fizikal dan memberi semua orang peluang untuk menyertai acara secara langsung."
    },
    zh: {
      title: "哪种做法能消除参与障碍？",
      prompt: "目前的活动场地无法让轮椅使用者进入。",
      options: ["提前提醒参与者入口有楼梯。", "向无法入场的参与者提供录像。", "换到轮椅使用者可以进入的场地。"],
      explanation: "更换场地能消除物理障碍，让所有人都有机会亲自参与。"
    }
  }
];
