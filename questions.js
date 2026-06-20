const questions = [
  // ==========================================
  // Category A: 課業與分組豬隊友 (1-5)
  // ==========================================
  {
    id: 1,
    category: "A",
    categoryName: "課業與分組豬隊友",
    text: "分組報告前夕，幽靈組員自稱打電動太累無法完成他負責的部分，你會？",
    options: [
      {
        text: "「沒關係我幫你做，你多休息！」",
        style: "placating"
      },
      {
        text: "「你太扯了！整組都被你拖累！」",
        style: "blaming"
      },
      {
        text: "「照約定，未完成我將向教授回報。」",
        style: "superReasonable"
      },
      {
        text: "「大家等下晚餐吃什麼？要吃大排檔嗎？」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 2,
    category: "A",
    categoryName: "課業與分組豬隊友",
    text: "上台報告沒人敢上去，教授在瞪人，你會？",
    options: [
      {
        text: "「好啦我去講，你們幫我按投影片。」",
        style: "placating"
      },
      {
        text: "「每次要上台就裝死，說好輪流的！」",
        style: "blaming"
      },
      {
        text: "「數據顯示上台加分，應派口條好的。」",
        style: "superReasonable"
      },
      {
        text: "「今天教室冷氣開好冷喔，幾度啊？」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 3,
    category: "A",
    categoryName: "課業與分組豬隊友",
    text: "分組到不認識且不合群的組員，你會怎麼開場？",
    options: [
      {
        text: "「大家好，請多指教！我都可以配合喔！」",
        style: "placating"
      },
      {
        text: "「先說好，這組不准有人擺爛當寄生蟲。」",
        style: "blaming"
      },
      {
        text: "「我們建立雲端資料夾，每週二開會。」",
        style: "superReasonable"
      },
      {
        text: "「嗨！你們看過這部動漫嗎？超好笑！」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 4,
    category: "A",
    categoryName: "課業與分組豬隊友",
    text: "討論報告時，組員一直滑手機戴耳機，你會？",
    options: [
      {
        text: "「有在聽嗎？討論無聊的話吃個餅乾？」",
        style: "placating"
      },
      {
        text: "「不想做就滾，別想白嫖分數！」",
        style: "blaming"
      },
      {
        text: "「你沒參與，小組進度已落後15分鐘。」",
        style: "superReasonable"
      },
      {
        text: "「你看這貓咪影片超療癒的，快來看！」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 5,
    category: "A",
    categoryName: "課業與分組豬隊友",
    text: "組員抄網頁害報告拿全班倒數，檢討會時你會說？",
    options: [
      {
        text: "「大家都盡力了，明年再注意就好了。」",
        style: "placating"
      },
      {
        text: "「就是你抄襲害死大家！去跟老師道歉！」",
        style: "blaming"
      },
      {
        text: "「此行為違規，需重寫並提複查申請。」",
        style: "superReasonable"
      },
      {
        text: "「分數不重要，我們封面最漂亮對吧？」",
        style: "irrelevant"
      }
    ]
  },

  // ==========================================
  // Category B: 戀愛修羅場與友情考驗 (6-10)
  // ==========================================
  {
    id: 6,
    category: "B",
    categoryName: "戀愛修羅場與友情考驗",
    text: "對象已讀不回一整天，深夜回說很忙，你會回？",
    options: [
      {
        text: "「辛苦了！對不起喔，你早點休息！」",
        style: "placating"
      },
      {
        text: "「忙到沒時間傳貼圖？你根本不想理我！」",
        style: "blaming"
      },
      {
        text: "「回覆頻率是信任基礎，此時差已超標。」",
        style: "superReasonable"
      },
      {
        text: "「你看這貓咪卡在紙箱裡，笑死！」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 7,
    category: "B",
    categoryName: "戀愛修羅場與友情考驗",
    text: "好友借車刮傷卻裝沒事，你會怎麼做？",
    options: [
      {
        text: "「沒事啦，友情重要，我自己去烤漆。」",
        style: "placating"
      },
      {
        text: "「刮成這樣還裝傻？以後別想跟我借！」",
        style: "blaming"
      },
      {
        text: "「烤漆估計要一千五，應由你負擔費用。」",
        style: "superReasonable"
      },
      {
        text: "「這刮痕很像閃電麥坤耶！要買刮刮樂嗎？」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 8,
    category: "B",
    categoryName: "戀愛修羅場與友情考驗",
    text: "死黨談戀愛連放你三次鴿子，你會對他說？",
    options: [
      {
        text: "「熱戀期我懂！女友重要，下次再約！」",
        style: "placating"
      },
      {
        text: "「有異性無人性！你把朋友當塑膠嗎？」",
        style: "blaming"
      },
      {
        text: "「我們約定履行率為0%，請提前預約。」",
        style: "superReasonable"
      },
      {
        text: "「你戀愛後氣場變粉紅了耶！看我新遊戲！」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 9,
    category: "B",
    categoryName: "戀愛修羅場與友情考驗",
    text: "在KTV目擊好友另一半與他人親密摟抱，你會？",
    options: [
      {
        text: "「天啊我要說嗎？說了分手都是我不好。」",
        style: "placating"
      },
      {
        text: "「你在這幹嘛？背叛我朋友，進去講清楚！」",
        style: "blaming"
      },
      {
        text: "「目擊率100%已構成違約，應客觀告知。」",
        style: "superReasonable"
      },
      {
        text: "「啊！輪到我唱倒帶了！今晚我是歌神！」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 10,
    category: "B",
    categoryName: "戀愛修羅場與友情考驗",
    text: "跟暗戀對象告白被發好人卡，朋友關心時你會說？",
    options: [
      {
        text: "「是我不夠好，配不上他，謝謝你們。」",
        style: "placating"
      },
      {
        text: "「專心功課是藉口！根本嫌我不好看！」",
        style: "blaming"
      },
      {
        text: "「告白失敗率為72%，這只是樣本收集。」",
        style: "superReasonable"
      },
      {
        text: "「沒事啦！我傳個超好笑的迷因給你們！」",
        style: "irrelevant"
      }
    ]
  },

  // ==========================================
  // Category C: 社團活動與校園生活 (11-15)
  // ==========================================
  {
    id: 11,
    category: "C",
    categoryName: "社團活動與校園生活",
    text: "籌備半年的成發遇颱風停課被迫延期，你會？",
    options: [
      {
        text: "「對不起，都是我排時間沒避開颱風季。」",
        style: "placating"
      },
      {
        text: "「當初誰堅持這天辦的？現在責任誰負？」",
        style: "blaming"
      },
      {
        text: "「這是不可抗力，應退保證金並延期。」",
        style: "superReasonable"
      },
      {
        text: "「風好大喔！外面有垃圾桶在飛耶！」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 12,
    category: "C",
    categoryName: "社團活動與校園生活",
    text: "社長為了搶票，活動前晚將工作甩鍋給你，你會？",
    options: [
      {
        text: "「好啦，你去搶！我今晚熬夜幫你做完。」",
        style: "placating"
      },
      {
        text: "「太沒責任感了吧！憑什麼爛攤子丟給我？」",
        style: "blaming"
      },
      {
        text: "「剩12小時，超出負荷我將無法完成。」",
        style: "superReasonable"
      },
      {
        text: "「搶哪一場？是那個韓團嗎？我也想去！」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 13,
    category: "C",
    categoryName: "社團活動與校園生活",
    text: "提案被學長姐酸「以前做過辦不起來」，你回應？",
    options: [
      {
        text: "「不好意思沒考慮周全，我再想別的。」",
        style: "placating"
      },
      {
        text: "「以前辦不好是你們沒能力，什麼邏輯？」",
        style: "blaming"
      },
      {
        text: "「以前失敗缺乏數據，新方案已改進變數。」",
        style: "superReasonable"
      },
      {
        text: "「學長今天髮型很有精神耶！換設計師嗎？」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 14,
    category: "C",
    categoryName: "社團活動與校園生活",
    text: "被直屬質問為何沒去聽發表、是否不重視他，你答？",
    options: [
      {
        text: "「對不起！我昨天有急事，下次必補祝！」",
        style: "placating"
      },
      {
        text: "「這情勒太誇張！為什麼我非去不可？」",
        style: "blaming"
      },
      {
        text: "「昨晚有其他課業，直屬非強制性社交。」",
        style: "superReasonable"
      },
      {
        text: "「學姐，你喝的珍奶是後門新開那家嗎？」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 15,
    category: "C",
    categoryName: "社團活動與校園生活",
    text: "帶宿營晚會氣氛冷淡、台下不配合超尷尬，你會？",
    options: [
      {
        text: "「對不起，是不是不好笑？大家配合一下。」",
        style: "placating"
      },
      {
        text: "「學弟妹擺臭臉是怎樣？不想玩就回帳篷！」",
        style: "blaming"
      },
      {
        text: "「分析低參與度是因疲憊，應改玩競賽。」",
        style: "superReasonable"
      },
      {
        text: "「既然大家不動，我表演單手伏地挺身！」",
        style: "irrelevant"
      }
    ]
  },

  // ==========================================
  // Category D: 家庭情緒與自我壓力 (16-20)
  // ==========================================
  {
    id: 16,
    category: "D",
    categoryName: "家庭情緒與自我壓力",
    text: "睡到中午被媽媽打來罵爛泥扶不上牆，你會答？",
    options: [
      {
        text: "「對不起，我太累了，我現在馬上去讀書。」",
        style: "placating"
      },
      {
        text: "「妳每天管東管西，讀大學很輕鬆嗎？」",
        style: "blaming"
      },
      {
        text: "「研究指出，大腦需要足夠睡眠以維持功能。」",
        style: "superReasonable"
      },
      {
        text: "「媽，學校後門早餐店打折，妳要猜價嗎？」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 17,
    category: "D",
    categoryName: "家庭情緒與自我壓力",
    text: "父母無預警突襲租屋處並碎念房間太亂，你會？",
    options: [
      {
        text: "「你們快坐，我立刻收！對不起弄這麼髒。」",
        style: "placating"
      },
      {
        text: "「來之前為什麼不說？有沒有尊重我隱私？」",
        style: "blaming"
      },
      {
        text: "「我是承租人，混亂僅是暫時物理熵增。」",
        style: "superReasonable"
      },
      {
        text: "「爸媽帶蘋果喔？我削給你們吃、看電視。」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 18,
    category: "D",
    categoryName: "家庭情緒與自我壓力",
    text: "被父母逼考公職，但你只想做設計或自媒體，你說？",
    options: [
      {
        text: "「我會買書看，但考不上能讓我做設計嗎？」",
        style: "placating"
      },
      {
        text: "「現在什麼時代？你們的觀念早就落伍了！」",
        style: "blaming"
      },
      {
        text: "「近年公務員福利遞減，數位產業增長快。」",
        style: "superReasonable"
      },
      {
        text: "「公務員上班都在泡茶，我要去學泡茶嗎？」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 19,
    category: "D",
    categoryName: "家庭情緒與自我壓力",
    text: "過年被親戚連環問感情、薪水、研究所，你會？",
    options: [
      {
        text: "「沒有啦...還在努力...阿姨吃糖果。」",
        style: "placating"
      },
      {
        text: "「問這有意義嗎？管好你們自己小孩就好！」",
        style: "blaming"
      },
      {
        text: "「感情與薪資屬隱私，我們來聊房價通膨。」",
        style: "superReasonable"
      },
      {
        text: "「阿姨妳的衣服超喜氣的！今年有中獎嗎？」",
        style: "irrelevant"
      }
    ]
  },
  {
    id: 20,
    category: "D",
    categoryName: "家庭情緒與自我壓力",
    text: "打工存錢買單眼相機卻被爸媽痛罵浪費，你會說？",
    options: [
      {
        text: "「對不起，我沒想清楚，以後會省吃儉用。」",
        style: "placating"
      },
      {
        text: "「這是我自己賺的錢！憑什麼罵我浪費！」",
        style: "blaming"
      },
      {
        text: "「相機是生財工具，接案半年內即可回收。」",
        style: "superReasonable"
      },
      {
        text: "「這鏡頭超酷的，我幫你們拍張照變年輕！」",
        style: "irrelevant"
      }
    ]
  }
];
