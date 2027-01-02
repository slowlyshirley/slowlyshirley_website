window.ANIMATE_DB = {
  buziliangli: {
    video: "assets/animate/story-p-LUtfdlo20.mp4",
    youtube: "p-LUtfdlo20",
    poster: "assets/animate/poster-p-LUtfdlo20.jpg",
    zh: {
      name: "不自量力",
      time: "三天",
      steps: [
        {
          title: "把編輯給的故事大綱 Excel 表上傳給 AI",
          text: "先把編輯提供的《不自量力》故事大綱 Excel 上傳給 AI，作為後面角色、場景、分鏡和聲音製作的依據。下面是這條片的成片分鏡，列出每個鏡頭的畫面和旁白。"
        },
        {
          title: "生成角色多角度圖片、場景圖片及道具圖片",
          text: "按故事設定生成角色、場景和道具，讓後面的鏡頭保持同一造型。這條片的角色是小狐狸和烏龜，場景包括港口、帆船和海面，道具包括風車和太陽眼鏡。",
          images: [
            { src: "assets/animate/buziliangli/characters/faifai.png", alt: "不自量力成片分鏡", caption: "小狐狸菲菲" },
            { src: "assets/animate/buziliangli/characters/turtle.png", alt: "不自量力成片分鏡", caption: "老海龜" },
            { src: "assets/animate/buziliangli/characters/captain.png", alt: "不自量力成片分鏡", caption: "海豚船長" }
          ]
        },
        {
          title: "生成影片影片Prompt資訊圖",
          text: "每個鏡頭生成鏡頭時間，人物，動作，場景，對白與鏡頭運用資料圖。",
          images: [
            { src: "assets/animate/buziliangli/storyboard/1.jpg", alt: "小狐狸在帆船上，碼頭上有烏龜", caption: "角色與場景：小狐狸、烏龜和港口" },
            { src: "assets/animate/buziliangli/storyboard/2.jpg", alt: "小狐狸在帆船上，碼頭上有烏龜", caption: "角色與場景：小狐狸、烏龜和港口" },
            { src: "assets/animate/buziliangli/storyboard/3.jpg", alt: "小狐狸在帆船上，碼頭上有烏龜", caption: "角色與場景：小狐狸、烏龜和港口" },
            { src: "assets/animate/buziliangli/storyboard/4.jpg", alt: "小狐狸在帆船上，碼頭上有烏龜", caption: "角色與場景：小狐狸、烏龜和港口" },
            { src: "assets/animate/buziliangli/storyboard/5.jpg", alt: "小狐狸在帆船上，碼頭上有烏龜", caption: "角色與場景：小狐狸、烏龜和港口" },
            { src: "assets/animate/buziliangli/storyboard/6.jpg", alt: "小狐狸在帆船上，碼頭上有烏龜", caption: "角色與場景：小狐狸、烏龜和港口" },
            { src: "assets/animate/buziliangli/storyboard/7.jpg", alt: "小狐狸在帆船上，碼頭上有烏龜", caption: "角色與場景：小狐狸、烏龜和港口" },
            { src: "assets/animate/buziliangli/storyboard/8.jpg", alt: "小狐狸在帆船上，碼頭上有烏龜", caption: "角色與場景：小狐狸、烏龜和港口" },
            { src: "assets/animate/buziliangli/storyboard/9.jpg", alt: "小狐狸在帆船上，碼頭上有烏龜", caption: "角色與場景：小狐狸、烏龜和港口" }
          ]
        },
        {
          title: "生成旁白及角色 TTS",
          text: "按故事大綱生成旁白，以及角色對白的 TTS。旁白和角色聲音分開處理，方便之後獨立配上影片。分鏡上寫明了每個鏡頭的台詞。"
        },
        {
          title: "影片生成",
          text: "AI 交付完整、沒有字幕的影片，並分開交付以下檔案：",
          deliver: ["完整沒有字幕的影片", "獨立旁白及角色 TTS", "獨立音效", "獨立背景音樂", "字幕 srt 檔"]
        }
      ]
    },
    en: {
      name: "不自量力 Cantonese version",
      time: "Three days",
      steps: [
        {
          title: "Upload the editor’s story-outline Excel to the AI",
          text: "The editor’s story-outline Excel for 《不自量力》 is uploaded to the AI first. It guides the later character, scene, storyboard and sound work. Below is this film’s storyboard, with the picture and narration for each shot."
        },
        {
          title: "Generate multi-angle character images, scene images and prop images",
          text: "Characters, scenes and props are generated from the story so later shots keep the same design. This film’s characters are the fox and the turtle. The scenes include the harbour, the sailboat and the sea, and the props include the pinwheel and sunglasses.",
          images: [ 
            { src: "assets/animate/buziliangli/characters/faifai.png", alt: "The Little Fox - FeiFei", caption: "The Little Fox - FeiFei" },
            { src: "assets/animate/buziliangli/characters/turtle.png", alt: "The Old Turtle", caption: "The Old Turtle" },
            { src: "assets/animate/buziliangli/characters/captain.png", alt: "Captain Dolphin", caption: "Captain Dolphin" }
          ]
        },
        {
          title: "Storyboards with Prompts",
          text: "The storyboards with prompts make it easier for the AI to understand what comes before and after each shot when generating additional shots later, improving the continuity of the video.",
          images: [
            { src: "assets/animate/buziliangli/storyboard/1.jpg", alt: "Characters and scene: fox, turtle and harbour", caption: "Characters and scene: fox, turtle and harbour" },
            { src: "assets/animate/buziliangli/storyboard/2.jpg", alt: "Characters and scene: fox, turtle and harbour", caption: "Characters and scene: fox, turtle and harbour" },
            { src: "assets/animate/buziliangli/storyboard/3.jpg", alt: "Characters and scene: fox, turtle and harbour", caption: "Characters and scene: fox, turtle and harbour" },
            { src: "assets/animate/buziliangli/storyboard/4.jpg", alt: "Characters and scene: fox, turtle and harbour", caption: "Characters and scene: fox, turtle and harbour" },
            { src: "assets/animate/buziliangli/storyboard/5.jpg", alt: "Characters and scene: fox, turtle and harbour", caption: "Characters and scene: fox, turtle and harbour" },
            { src: "assets/animate/buziliangli/storyboard/6.jpg", alt: "Characters and scene: fox, turtle and harbour", caption: "Characters and scene: fox, turtle and harbour" },
            { src: "assets/animate/buziliangli/storyboard/7.jpg", alt: "Characters and scene: fox, turtle and harbour", caption: "Characters and scene: fox, turtle and harbour" },
            { src: "assets/animate/buziliangli/storyboard/8.jpg", alt: "Characters and scene: fox, turtle and harbour", caption: "Characters and scene: fox, turtle and harbour" },
            { src: "assets/animate/buziliangli/storyboard/9.jpg", alt: "Characters and scene: fox, turtle and harbour", caption: "Characters and scene: fox, turtle and harbour" }
          ]
        },
        {
          title: "Generate narration and character TTS",
          text: "Narration and character dialogue TTS are generated from the story outline. They are kept separate so they can be placed on the video independently. The storyboard records the lines for each shot."
        },
        {
          title: "Video generation",
          text: "The AI delivers a complete video without subtitles, plus these separate files:",
          deliver: ["The complete video without subtitles", "Separate narration and character TTS", "Separate sound effects", "Separate background music", "Subtitle SRT file"]
        }
      ]
    }
  },
  liangli: {
    video: "assets/animate/story-6hgnJdKWRSs.mp4",
    youtube: "6hgnJdKWRSs",
    poster: "assets/animate/poster-6hgnJdKWRSs.jpg",
    zh: {
      name: "量力而為",
      time: "四天",
      steps: [
        {
          title: "把編輯給的故事大綱 Excel 表上傳給 AI",
          text: "先把編輯提供的《量力而為》故事大綱 Excel 上傳給 AI，作為後面角色、場景、分鏡和聲音製作的依據。下面是這條片的成片分鏡，列出每個鏡頭的畫面和旁白。",
          images: [
            { src: "assets/animate/liangli/storyboard-01.jpg", alt: "量力而為成片分鏡", caption: "《量力而為》成片分鏡" }
          ]
        },
        {
          title: "生成角色多角度圖片、場景圖片及道具圖片",
          text: "按故事設定生成角色多角度圖，同時生成場景圖和道具圖，讓後面的鏡頭保持同一造型。這條片的角色包括荀吳、鼓國叛徒、晉軍和鼓國軍人。",
          images: [
            { src: "assets/animate/liangli/characters/Xun_wu.jpeg", alt: "荀吳", caption: "荀吳" },
            { src: "assets/animate/liangli/characters/traitor.jpeg", alt: "鼓國叛徒", caption: "鼓國叛徒" },
            { src: "assets/animate/liangli/characters/se_army.jpeg", alt: "晉軍群組", caption: "晉軍老軍人" },
            { src: "assets/animate/liangli/characters/junior_army.jpeg", alt: "晉軍部屬", caption: "晉軍年青部下" },
            { src: "assets/animate/liangli/characters/Soilder.jpeg", alt: "鼓國軍人", caption: "鼓國軍人" },
            { src: "assets/animate/liangli/characters/porter_a.jpeg", alt: "晉軍苦力工人", caption: "晉軍苦力工人" },
            { src: "assets/animate/liangli/characters/porter_b.jpeg", alt: "晉軍苦力老工人", caption: "晉軍苦力老工人" }
          ]
        },
        {
          title: "生成影片影片Prompt資訊圖",
          text: "每個鏡頭生成鏡頭時間，人物，動作，場景，對白與鏡頭運用資料圖。",
          images: [
            { src: "assets/animate/liangli/storyboard/1.jpg", alt: "量力而為首幀", caption: "首幀：晉國軍營" },
            { src: "assets/animate/liangli/storyboard/2.jpg", alt: "量力而為首幀", caption: "首幀：晉國軍營" },
            { src: "assets/animate/liangli/storyboard/3.jpg", alt: "量力而為首幀", caption: "首幀：晉國軍營" },
            { src: "assets/animate/liangli/storyboard/4.jpg", alt: "量力而為首幀", caption: "首幀：晉國軍營" },
            { src: "assets/animate/liangli/storyboard/5.jpg", alt: "量力而為首幀", caption: "首幀：晉國軍營" },
            { src: "assets/animate/liangli/storyboard/6.jpg", alt: "量力而為首幀", caption: "首幀：晉國軍營" },
            { src: "assets/animate/liangli/storyboard/7.jpg", alt: "量力而為首幀", caption: "首幀：晉國軍營" }
          ]
        },
        {
          title: "生成旁白及角色 TTS",
          text: "按故事大綱生成旁白，以及角色對白的 TTS。旁白和角色聲音分開處理，方便之後獨立配上影片。分鏡上寫明了每個鏡頭的台詞。"
        },
        {
          title: "影片生成",
          text: "AI 交付完整、沒有字幕的影片，並分開交付以下檔案：",
          deliver: ["完整沒有字幕的影片", "獨立旁白及角色 TTS", "獨立音效", "獨立背景音樂", "字幕 srt 檔"]
        }
      ]
    },
    en: {
      name: "量力而為 Cantonese version",
      time: "Four days",
      steps: [
        {
          title: "Upload the editor’s story-outline Excel to the AI",
          text: "The editor’s story-outline Excel for 《量力而為》 is uploaded to the AI first. It guides the later character, scene, storyboard and sound work. Below is this film’s storyboard, with the picture and narration for each shot.",
          images: [
            { src: "assets/animate/liangli/storyboard-01.jpg", alt: "《量力而為》 storyboard", caption: "《量力而為》 storyboard" }
          ]
        },
        {
          title: "Generate multi-angle character images, scene images and prop images",
          text: "Multi-angle character sheets are generated together with scene and prop images, so later shots keep the same design. This film’s characters include Xun Wu, the Gu state traitor, the Jin army and the Gu soldiers.",
          images: [
            { src: "assets/animate/liangli/characters/Xun_wu.jpeg", alt: "Xun Wu", caption: "Xun Wu" },
            { src: "assets/animate/liangli/characters/traitor.jpeg", alt: "Gu state traitor", caption: "Gu state traitor" },
            { src: "assets/animate/liangli/characters/se_army.jpeg", alt: "Jin army veteran", caption: "Jin army veteran" },
            { src: "assets/animate/liangli/characters/junior_army.jpeg", alt: "Young Jin army subordinate", caption: "Young Jin army subordinate" },
            { src: "assets/animate/liangli/characters/Soilder.jpeg", alt: "Gu soldier", caption: "Gu soldier" },
            { src: "assets/animate/liangli/characters/porter_a.jpeg", alt: "Jin army porter", caption: "Jin army porter" },
            { src: "assets/animate/liangli/characters/porter_b.jpeg", alt: "Older Jin army porter", caption: "Older Jin army porter" }
          ]
        },
        {
          title: "Storyboards with Prompts",
          text: "The storyboards with prompts make it easier for the AI to understand what comes before and after each shot when generating additional shots later, improving the continuity of the video.",
          images: [
            { src: "assets/animate/liangli/storyboard/1.jpg", alt: "First frame: Jin army camp", caption: "First frame: Jin army camp" },
            { src: "assets/animate/liangli/storyboard/2.jpg", alt: "First frame: Jin army camp", caption: "First frame: Jin army camp" },
            { src: "assets/animate/liangli/storyboard/3.jpg", alt: "First frame: Jin army camp", caption: "First frame: Jin army camp" },
            { src: "assets/animate/liangli/storyboard/4.jpg", alt: "First frame: Jin army camp", caption: "First frame: Jin army camp" },
            { src: "assets/animate/liangli/storyboard/5.jpg", alt: "First frame: Jin army camp", caption: "First frame: Jin army camp" },
            { src: "assets/animate/liangli/storyboard/6.jpg", alt: "First frame: Jin army camp", caption: "First frame: Jin army camp" },
            { src: "assets/animate/liangli/storyboard/7.jpg", alt: "First frame: Jin army camp", caption: "First frame: Jin army camp" }
          ]
        },
        {
          title: "Generate narration and character TTS",
          text: "Narration and character dialogue TTS are generated from the story outline. They are kept separate so they can be placed on the video independently. The storyboard records the lines for each shot."
        },
        {
          title: "Video generation",
          text: "The AI delivers a complete video without subtitles, plus these separate files:",
          deliver: ["The complete video without subtitles", "Separate narration and character TTS", "Separate sound effects", "Separate background music", "Subtitle SRT file"]
        }
      ]
    }
  },
  qikai: {
    video: "assets/animate/story-PP8S1S-aA9g.mp4",
    youtube: "PP8S1S-aA9g",
    poster: "assets/animate/poster-PP8S1S-aA9g.jpg",
    zh: {
      name: "旗開得勝",
      time: "三天",
      steps: [
        {
          title: "把編輯給的故事大綱 Excel 表上傳給 AI",
          text: "先把編輯提供的《旗開得勝》故事大綱 Excel 上傳給 AI，作為後面角色、場景、分鏡和聲音製作的依據。下面是這條片的成片分鏡，列出每個鏡頭的畫面和旁白。",
          images: [
            { src: "assets/animate/qikai/storyboard-01.jpg", alt: "旗開得勝成片分鏡", caption: "《旗開得勝》成片分鏡" }
          ]
        },
        {
          title: "生成角色多角度圖片、場景圖片及道具圖片",
          text: "按故事設定生成角色多角度圖，同時生成場景圖和道具圖，讓後面的鏡頭保持同一造型。這條片的角色包括小飛龍、貓頭鷹老師和幾位小巫師。",
          images: [
            { src: "assets/animate/qikai/characters/DRAGON.png", alt: "小飛龍", caption: "小飛龍" },
            { src: "assets/animate/qikai/characters/LILI.png", alt: "莉莉", caption: "莉莉" },
            { src: "assets/animate/qikai/characters/OWL.png", alt: "貓頭鷹", caption: "貓頭鷹" },
            { src: "assets/animate/qikai/characters/WIZ_A.png", alt: "巫師A", caption: "巫師A" },
            { src: "assets/animate/qikai/characters/WIZ_B.png", alt: "巫師B", caption: "巫師B" },
            { src: "assets/animate/qikai/characters/WIZ_C.png", alt: "巫師B", caption: "巫師C" },
            { src: "assets/animate/qikai/characters/HORN.png", alt: "號角手", caption: "號角手" }
          ]
        },
        {
          title: "生成影片影片Prompt資訊圖",
          text: "每個鏡頭生成鏡頭時間，人物，動作，場景，對白與鏡頭運用資料圖。",
          images: [
            { src: "assets/animate/qikai/storyboard/1.jpg", alt: "旗開得勝首幀", caption: "首幀：三位小巫師站在比賽場上" },
            { src: "assets/animate/qikai/storyboard/2.jpg", alt: "旗開得勝首幀", caption: "首幀：三位小巫師站在比賽場上" },
            { src: "assets/animate/qikai/storyboard/3.jpg", alt: "旗開得勝首幀", caption: "首幀：三位小巫師站在比賽場上" },
            { src: "assets/animate/qikai/storyboard/4.jpg", alt: "旗開得勝首幀", caption: "首幀：三位小巫師站在比賽場上" },
            { src: "assets/animate/qikai/storyboard/5.jpg", alt: "旗開得勝首幀", caption: "首幀：三位小巫師站在比賽場上" },
            { src: "assets/animate/qikai/storyboard/6.jpg", alt: "旗開得勝首幀", caption: "首幀：三位小巫師站在比賽場上" },
            { src: "assets/animate/qikai/storyboard/7.jpg", alt: "旗開得勝首幀", caption: "首幀：三位小巫師站在比賽場上" },
            { src: "assets/animate/qikai/storyboard/8.jpg", alt: "旗開得勝首幀", caption: "首幀：三位小巫師站在比賽場上" }
          ]
        },
        {
          title: "生成旁白及角色 TTS",
          text: "按故事大綱生成旁白，以及角色對白的 TTS。旁白和角色聲音分開處理，方便之後獨立配上影片。分鏡上寫明了每個鏡頭的台詞。",
          images: [
            { src: "assets/animate/qikai/storyboard-02.jpg", alt: "旗開得勝分鏡上的台詞", caption: "分鏡寫明旁白和台詞" }
          ]
        },
        {
          title: "影片生成",
          text: "AI 交付完整、沒有字幕的影片，並分開交付以下檔案：",
          deliver: ["完整沒有字幕的影片", "獨立旁白及角色 TTS", "獨立音效", "獨立背景音樂", "字幕 srt 檔"]
        }
      ]
    },
    en: {
      name: "旗開得勝 Cantonese version",
      time: "Three days",
      steps: [
        {
          title: "Upload the editor’s story-outline Excel to the AI",
          text: "The editor’s story-outline Excel for 《旗開得勝》 is uploaded to the AI first. It guides the later character, scene, storyboard and sound work. Below is this film’s storyboard, with the picture and narration for each shot.",
          images: [
            { src: "assets/animate/qikai/storyboard-01.jpg", alt: "《旗開得勝》 storyboard", caption: "《旗開得勝》 storyboard" }
          ]
        },
        {
          title: "Generate multi-angle character images, scene images and prop images",
          text: "Multi-angle character sheets are generated together with scene and prop images, so later shots keep the same design. This film’s characters include the little dragon, the owl teacher and the young wizards.",
          images: [
            { src: "assets/animate/qikai/characters/DRAGON.png", alt: "Little dragon", caption: "Little dragon" },
            { src: "assets/animate/qikai/characters/LILI.png", alt: "Lili", caption: "Lili" },
            { src: "assets/animate/qikai/characters/OWL.png", alt: "Owl", caption: "Owl" },
            { src: "assets/animate/qikai/characters/WIZ_A.png", alt: "Wizard A", caption: "Wizard A" },
            { src: "assets/animate/qikai/characters/WIZ_B.png", alt: "Wizard B", caption: "Wizard B" },
            { src: "assets/animate/qikai/characters/WIZ_C.png", alt: "Wizard B", caption: "Wizard C" },
            { src: "assets/animate/qikai/characters/HORN.png", alt: "Horn player", caption: "Horn player" }
          ]
        },
        {
          title: "Storyboards with Prompts",
          text: "The storyboards with prompts make it easier for the AI to understand what comes before and after each shot when generating additional shots later, improving the continuity of the video.",
          images: [
            { src: "assets/animate/qikai/storyboard/1.jpg", alt: "First frame: three young wizards on the contest field", caption: "First frame: three young wizards on the contest field" },
            { src: "assets/animate/qikai/storyboard/2.jpg", alt: "First frame: three young wizards on the contest field", caption: "First frame: three young wizards on the contest field" },
            { src: "assets/animate/qikai/storyboard/3.jpg", alt: "First frame: three young wizards on the contest field", caption: "First frame: three young wizards on the contest field" },
            { src: "assets/animate/qikai/storyboard/4.jpg", alt: "First frame: three young wizards on the contest field", caption: "First frame: three young wizards on the contest field" },
            { src: "assets/animate/qikai/storyboard/5.jpg", alt: "First frame: three young wizards on the contest field", caption: "First frame: three young wizards on the contest field" },
            { src: "assets/animate/qikai/storyboard/6.jpg", alt: "First frame: three young wizards on the contest field", caption: "First frame: three young wizards on the contest field" },
            { src: "assets/animate/qikai/storyboard/7.jpg", alt: "First frame: three young wizards on the contest field", caption: "First frame: three young wizards on the contest field" },
            { src: "assets/animate/qikai/storyboard/8.jpg", alt: "First frame: three young wizards on the contest field", caption: "First frame: three young wizards on the contest field" }
          ]
        },
        {
          title: "Generate narration and character TTS",
          text: "Narration and character dialogue TTS are generated from the story outline. They are kept separate so they can be placed on the video independently. The storyboard records the lines for each shot.",
          images: [
            { src: "assets/animate/qikai/storyboard-02.jpg", alt: "The storyboard records the narration and lines", caption: "The storyboard records the narration and lines" }
          ]
        },
        {
          title: "Video generation",
          text: "The AI delivers a complete video without subtitles, plus these separate files:",
          deliver: ["The complete video without subtitles", "Separate narration and character TTS", "Separate sound effects", "Separate background music", "Subtitle SRT file"]
        }
      ]
    }
  },
  houlaijushang: {
    video: "assets/animate/story-hFO-khmmIfk.mp4",
    youtube: "hFO-khmmIfk",
    poster: "assets/animate/poster-hFO-khmmIfk.jpg",
    zh: {
      name: "後來居上",
      time: "三天",
      steps: [
        {
          title: "把編輯給的故事大綱 Excel 表上傳給 AI",
          text: "先把編輯提供的《後來居上》故事大綱 Excel 上傳給 AI，作為後面角色、場景、分鏡和聲音製作的依據。下面是這條片的成片分鏡，列出每個鏡頭的畫面和旁白。",
          images: [
            { src: "asset", alt: "後來居上成片分鏡", caption: "《後來居上》成片分鏡" }
          ]
        },
        {
          title: "生成角色多角度圖片、場景圖片及道具圖片",
          text: "按故事設定生成角色多角度圖，同時生成場景圖和道具圖，讓後面的鏡頭保持同一造型。這條片的角色包括汲黯、漢武帝，以及官員和百姓。",
          images: [
            { src: "assets/animate/houlaijushang/characters/main_character.jpg", alt: "汲黯", caption: "汲黯" },
            { src: "assets/animate/houlaijushang/characters/king.jpg", alt: "漢武帝", caption: "漢武帝" },
            { src: "assets/animate/houlaijushang/characters/other.jpg", alt: "官員及百姓", caption: "官員及百姓" }
          ]
        },
        {
          title: "生成影片影片Prompt資訊圖",
          text: "每個鏡頭生成鏡頭時間，人物，動作，場景，對白與鏡頭運用資料圖。",
          images: [
            { src: "assets/animate/houlaijushang/storyboard/1.jpg", alt: "後來居上首幀", caption: "首幀：汲黯在朝堂上" },
            { src: "assets/animate/houlaijushang/storyboard/2.jpg", alt: "後來居上首幀", caption: "首幀：汲黯在朝堂上" },
            { src: "assets/animate/houlaijushang/storyboard/3.jpg", alt: "後來居上首幀", caption: "首幀：汲黯在朝堂上" },
            { src: "assets/animate/houlaijushang/storyboard/4.jpg", alt: "後來居上首幀", caption: "首幀：汲黯在朝堂上" },
            { src: "assets/animate/houlaijushang/storyboard/5.jpg", alt: "後來居上首幀", caption: "首幀：汲黯在朝堂上" },
            { src: "assets/animate/houlaijushang/storyboard/6.jpg", alt: "後來居上首幀", caption: "首幀：汲黯在朝堂上" },
            { src: "assets/animate/houlaijushang/storyboard/7.jpg", alt: "後來居上首幀", caption: "首幀：汲黯在朝堂上" }
          ]
        },
        {
          title: "生成旁白及角色 TTS",
          text: "按故事大綱生成旁白，以及角色對白的 TTS。旁白和角色聲音分開處理，方便之後獨立配上影片。分鏡上寫明了每個鏡頭的台詞。",
          images: [
            { src: "assets/animate/houlaijushang/storyboard-02.jpg", alt: "後來居上分鏡上的台詞", caption: "分鏡寫明旁白和台詞" }
          ]
        },
        {
          title: "影片生成",
          text: "AI 交付完整、沒有字幕的影片，並分開交付以下檔案：",
          deliver: ["完整沒有字幕的影片", "獨立旁白及角色 TTS", "獨立音效", "獨立背景音樂", "字幕 srt 檔"]
        }
      ]
    },
    en: {
      name: "後來居上",
      time: "Three days",
      steps: [
        {
          title: "Upload the editor’s story-outline Excel to the AI",
          text: "The editor’s story-outline Excel for 《後來居上》 is uploaded to the AI first. It guides the later character, scene, storyboard and sound work. Below is this film’s storyboard, with the picture and narration for each shot.",
          images: [
            { src: "asset", alt: "《後來居上》 storyboard", caption: "《後來居上》 storyboard" }
          ]
        },
        {
          title: "Generate multi-angle character images, scene images and prop images",
          text: "Multi-angle character sheets are generated together with scene and prop images, so later shots keep the same design. This film’s characters include Ji An, Emperor Wu of Han, and the officials and common people.",
          images: [
            { src: "assets/animate/houlaijushang/characters/main_character.jpg", alt: "Ji An", caption: "Ji An" },
            { src: "assets/animate/houlaijushang/characters/king.jpg", alt: "Emperor Wu Han", caption: "Emperor Wu Han" },
            { src: "assets/animate/houlaijushang/characters/other.jpg", alt: "Officials and Citizen", caption: "Officials and Citizen" }
          ]
        },
        {
          title: "Storyboards with Prompts",
          text: "The storyboards with prompts make it easier for the AI to understand what comes before and after each shot when generating additional shots later, improving the continuity of the video.",
          images: [
            { src: "assets/animate/houlaijushang/storyboard/1.jpg", alt: "First frame: Ji An in the court hall", caption: "First frame: Ji An in the court hall" },
            { src: "assets/animate/houlaijushang/storyboard/2.jpg", alt: "First frame: Ji An in the court hall", caption: "First frame: Ji An in the court hall" },
            { src: "assets/animate/houlaijushang/storyboard/3.jpg", alt: "First frame: Ji An in the court hall", caption: "First frame: Ji An in the court hall" },
            { src: "assets/animate/houlaijushang/storyboard/4.jpg", alt: "First frame: Ji An in the court hall", caption: "First frame: Ji An in the court hall" },
            { src: "assets/animate/houlaijushang/storyboard/5.jpg", alt: "First frame: Ji An in the court hall", caption: "First frame: Ji An in the court hall" },
            { src: "assets/animate/houlaijushang/storyboard/6.jpg", alt: "First frame: Ji An in the court hall", caption: "First frame: Ji An in the court hall" },
            { src: "assets/animate/houlaijushang/storyboard/7.jpg", alt: "First frame: Ji An in the court hall", caption: "First frame: Ji An in the court hall" }
          ]
        },
        {
          title: "Generate narration and character TTS",
          text: "Narration and character dialogue TTS are generated from the story outline. They are kept separate so they can be placed on the video independently. The storyboard records the lines for each shot.",
          images: [
            { src: "assets/animate/houlaijushang/storyboard-02.jpg", alt: "The storyboard records the narration and lines", caption: "The storyboard records the narration and lines" }
          ]
        },
        {
          title: "Video generation",
          text: "The AI delivers a complete video without subtitles, plus these separate files:",
          deliver: ["The complete video without subtitles", "Separate narration and character TTS", "Separate sound effects", "Separate background music", "Subtitle SRT file"]
        }
      ]
    }
  },
  jizhongshengzhi: {
    video: "assets/animate/story-wc3KcKHLEDQ.mp4",
    youtube: "wc3KcKHLEDQ",
    poster: "assets/animate/poster-wc3KcKHLEDQ.jpg",
    zh: {
      name: "急中生智",
      time: "一星期",
      steps: [
        {
          title: "把編輯給的故事大綱 Excel 表上傳給 AI",
          text: "先把編輯提供的《急中生智》故事大綱 Excel 上傳給 AI，作為後面角色、場景、分鏡和聲音製作的依據。下面是這條片的成片分鏡，列出每個鏡頭的畫面和旁白。",
          images: [
            { src: "assets/animate/jizhongshengzhi/storyboard-01.jpg", alt: "急中生智成片分鏡", caption: "《急中生智》成片分鏡" }
          ]
        },
        {
          title: "生成角色多角度圖片、場景圖片及道具圖片",
          text: "按故事設定生成角色多角度圖，同時生成場景圖和道具圖，讓後面的鏡頭保持同一造型。這條片的角色包括小紅帽、外婆和狼，道具包括水果籃、智慧手錶和手機。",
          images: [
            { src: "assets/animate/jizhongshengzhi/characters/red.png", alt: "小紅帽", caption: "小紅帽" },
            { src: "assets/animate/jizhongshengzhi/characters/grandma.png", alt: "外婆", caption: "外婆" },
            { src: "assets/animate/jizhongshengzhi/characters/wolf.png", alt: "狼", caption: "狼" },
            { src: "assets/animate/jizhongshengzhi/characters/basket.png", alt: "手提籃", caption: "手提籃" },
            { src: "assets/animate/jizhongshengzhi/characters/phone.png", alt: "手提電話", caption: "手提電話" },
            { src: "assets/animate/jizhongshengzhi/characters/watch.png", alt: "智慧手錶", caption: "道具：智慧手錶" }
          ]
        },
        {
          title: "生成影片影片Prompt資訊圖",
          text: "每個鏡頭生成鏡頭時間，人物，動作，場景，對白與鏡頭運用資料圖。",
          images: [
            { src: "assets/animate/jizhongshengzhi/storyboard/1.jpg", alt: "急中生智首幀", caption: "首幀：小紅帽走向森林裏的木屋" },
            { src: "assets/animate/jizhongshengzhi/storyboard/2.jpg", alt: "急中生智首幀", caption: "首幀：小紅帽走向森林裏的木屋" },
            { src: "assets/animate/jizhongshengzhi/storyboard/3.jpg", alt: "急中生智首幀", caption: "首幀：小紅帽走向森林裏的木屋" },
            { src: "assets/animate/jizhongshengzhi/storyboard/4.jpg", alt: "急中生智首幀", caption: "首幀：小紅帽走向森林裏的木屋" },
            { src: "assets/animate/jizhongshengzhi/storyboard/5.jpg", alt: "急中生智首幀", caption: "首幀：小紅帽走向森林裏的木屋" },
            { src: "assets/animate/jizhongshengzhi/storyboard/6.jpg", alt: "急中生智首幀", caption: "首幀：小紅帽走向森林裏的木屋" },
            { src: "assets/animate/jizhongshengzhi/storyboard/7.jpg", alt: "急中生智首幀", caption: "首幀：小紅帽走向森林裏的木屋" },
            { src: "assets/animate/jizhongshengzhi/storyboard/8.jpg", alt: "急中生智首幀", caption: "首幀：小紅帽走向森林裏的木屋" }
          ]
        },
        {
          title: "生成旁白及角色 TTS",
          text: "按故事大綱生成旁白，以及角色對白的 TTS。旁白和角色聲音分開處理，方便之後獨立配上影片。分鏡上寫明了每個鏡頭的台詞。"
        },
        {
          title: "影片生成",
          text: "AI 交付完整、沒有字幕的影片，並分開交付以下檔案：",
          deliver: ["完整沒有字幕的影片", "獨立旁白及角色 TTS", "獨立音效", "獨立背景音樂", "字幕 srt 檔"]
        }
      ]
    },
    en: {
      name: "急中生智",
      time: "One week",
      steps: [
        {
          title: "Upload the editor’s story-outline Excel to the AI",
          text: "The editor’s story-outline Excel for 《急中生智》 is uploaded to the AI first. It guides the later character, scene, storyboard and sound work. Below is this film’s storyboard, with the picture and narration for each shot.",
          images: [
            { src: "assets/animate/jizhongshengzhi/storyboard-01.jpg", alt: "《急中生智》 storyboard", caption: "《急中生智》 storyboard" }
          ]
        },
        {
          title: "Generate multi-angle character images, scene images and prop images",
          text: "Multi-angle character sheets are generated together with scene and prop images, so later shots keep the same design. This film’s characters include Little Red Riding Hood, Grandma and the wolf. The props include the fruit basket, the smartwatch and the phone.",
          images: [
            { src: "assets/animate/jizhongshengzhi/characters/red.png", alt: "Little Red Riding Hood", caption: "Little Red Riding Hood" },
            { src: "assets/animate/jizhongshengzhi/characters/grandma.png", alt: "Grandma", caption: "Grandma" },
            { src: "assets/animate/jizhongshengzhi/characters/wolf.png", alt: "Wolf", caption: "Wolf" },
            { src: "assets/animate/jizhongshengzhi/characters/basket.png", alt: "Basket", caption: "Basket" },
            { src: "assets/animate/jizhongshengzhi/characters/phone.png", alt: "Mobile phone", caption: "Mobile phone" },
            { src: "assets/animate/jizhongshengzhi/characters/watch.png", alt: "Smartwatch", caption: "Prop: smartwatch" }
          ]
        },
        {
          title: "Storyboards with Prompts",
          text: "The storyboards with prompts make it easier for the AI to understand what comes before and after each shot when generating additional shots later, improving the continuity of the video.",
          images: [
            { src: "assets/animate/jizhongshengzhi/storyboard/1.jpg", alt: "First frame: Little Red Riding Hood walking toward the cabin", caption: "First frame: Little Red Riding Hood walking toward the cabin" },
            { src: "assets/animate/jizhongshengzhi/storyboard/2.jpg", alt: "First frame: Little Red Riding Hood walking toward the cabin", caption: "First frame: Little Red Riding Hood walking toward the cabin" },
            { src: "assets/animate/jizhongshengzhi/storyboard/3.jpg", alt: "First frame: Little Red Riding Hood walking toward the cabin", caption: "First frame: Little Red Riding Hood walking toward the cabin" },
            { src: "assets/animate/jizhongshengzhi/storyboard/4.jpg", alt: "First frame: Little Red Riding Hood walking toward the cabin", caption: "First frame: Little Red Riding Hood walking toward the cabin" },
            { src: "assets/animate/jizhongshengzhi/storyboard/5.jpg", alt: "First frame: Little Red Riding Hood walking toward the cabin", caption: "First frame: Little Red Riding Hood walking toward the cabin" },
            { src: "assets/animate/jizhongshengzhi/storyboard/6.jpg", alt: "First frame: Little Red Riding Hood walking toward the cabin", caption: "First frame: Little Red Riding Hood walking toward the cabin" },
            { src: "assets/animate/jizhongshengzhi/storyboard/7.jpg", alt: "First frame: Little Red Riding Hood walking toward the cabin", caption: "First frame: Little Red Riding Hood walking toward the cabin" },
            { src: "assets/animate/jizhongshengzhi/storyboard/8.jpg", alt: "First frame: Little Red Riding Hood walking toward the cabin", caption: "First frame: Little Red Riding Hood walking toward the cabin" }
          ]
        },
        {
          title: "Generate narration and character TTS",
          text: "Narration and character dialogue TTS are generated from the story outline. They are kept separate so they can be placed on the video independently. The storyboard records the lines for each shot."
        },
        {
          title: "Video generation",
          text: "The AI delivers a complete video without subtitles, plus these separate files:",
          deliver: ["The complete video without subtitles", "Separate narration and character TTS", "Separate sound effects", "Separate background music", "Subtitle SRT file"]
        }
      ]
    }
  }
};
