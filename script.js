let anxiety = 0;

const anxietyText = document.getElementById("anxiety");

const sceneText = document.getElementById("scene-text");

const choicesDiv = document.getElementById("choices");

const background = document.getElementById("background");

const darkOverlay = document.getElementById("dark-overlay");

const character = document.getElementById("character");

const startBtn = document.getElementById("start-btn");

const startScreen = document.getElementById("start-screen");




// 開始按鈕
startBtn.onclick = () => {

  startScreen.style.display = "none";

  showScene("start");

};




// 場景資料
const scenes = {

  start:{

    background:"images/room.jpg",

    character:"images/char.1.png",

    text:"宿舍裡一片安靜，此時，桌上的手機突然傳來振動聲，她順手拿起點開 IG，第一條動態就是班上同學發的精緻偽素顏妝容，背後還寫著早八好累，小雲不自覺地對著鏡子看了看自己的臉，一股莫名的壓迫感在胸口蔓延開來，她開始在心裡反覆挑剔自己的五官",

    choices:[

      {
        text:"花很多時間化妝遮瑕",

        anxietyChange:2,

        nextScene:"classroom"
      },

      {
        text:"簡單整理後直接出門",

        anxietyChange:0,

        nextScene:"classroom"
      },

      {
        text:"關掉社群媒體",

        anxietyChange:-1,

        nextScene:"classroom"
      }

    ]
  },




  classroom:{

    background:"images/classroom.jpg",

    character:"images/char.2.png",

    text:"距離上課還有十分鐘，小雲剛在座位上坐下，隔壁排女同學們的嘻笑聲就傳了過來，她們正對著某位百萬網紅的新貼文指指點點「天啊，她這張圖也修太多了吧？」、「可是她本人真的很瘦耶，現在長得好看、身材好的人，真的比較容易被注意吧」這些話飄進小雲耳裡，突然自卑了起來，整個人開始坐立難安 。",

    choices:[

      {
        text:"偷偷檢查自己的臉",

        anxietyChange:2,

        nextScene:"social"
      },

      {
        text:"專心上課",

        anxietyChange:-1,

        nextScene:"social"
      },

      {
        text:"開始批評自己",

        anxietyChange:1,

        nextScene:"social"
      }

    ]
  },




  social:{

    background:"images/social.jpg",

    character:"images/char.3.png",

    text:"下課後，小雲選了一張挑了很久、調了半小時的自拍照上傳到 IG,然而,過了快一小時,手機卻異常地安靜，一直重整頁面，期待看到紅色愛心跳出來。這時，突然跳出一則新留言，點開一看，竟然是系上同學寫說「這張是不是修太重啊？右邊牆壁好像歪了？」這句話讓小雲腦袋瞬間一片空白，內心的羞恥與失控感頓時湧上心頭 。",

    choices:[

      {
        text:"刪掉照片",

        anxietyChange:2,

        nextScene:"party"
      },

      {
        text:"離開社群",

        anxietyChange:-2,

        nextScene:"party"
      },

      {
        text:"瘋狂刷新留言",

        anxietyChange:3,

        nextScene:"party"
      }

    ]
  },




  party:{

    background:"images/party.jpg",

    character:"images/char.4.png",

    text:"傍晚，朋友們約小雲晚上一起去新開的網美餐廳聚餐，小雲走到全身鏡前，看著鏡子裡的自己，開始猶豫和恐懼，「大家今天肯定都會打扮吧？我這樣去，大家會不會覺得我今天很醜？」可她最近自己已經因為外貌焦慮推掉好幾次活動了，如果今晚再拒絕，自己可能會慢慢被排擠、和朋友們徹底疏遠 。",

    choices:[

      {
        text:"拒絕聚餐",

        anxietyChange:2,

        nextScene:"photo"
      },

      {
        text:"鼓起勇氣參加",

        anxietyChange:-1,

        nextScene:"photo"
      },

      {
        text:"坦承自己的焦慮",

        anxietyChange:-2,

        nextScene:"photo"
      }

    ]
  },

  photo:{

  background:"images/photo.jpg",

  character:"images/char.4.png",

  text:"深夜，她的手機突然瘋狂地狂震起來，原來是班上主揪的同學在整理舊相簿時，翻出了大一剛入學的黑歷史大合照，並發到 IG 限時動態上。照片裡的小雲正對著鏡頭大笑，對比旁邊精緻的同學，這張被公開示眾的真實模樣，讓小雲內心頓時警鐘大作，窒息與背叛感瞬間將她淹沒。",

  choices:[

    {
      text:"私訊同學拜託刪掉照片",

      anxietyChange:2,

      nextScene:"shopping"
    },

    {
      text:"裝作沒看到",

      anxietyChange:0,

      nextScene:"shopping"
    },

    {
      text:"幽默轉發並自嘲",

      anxietyChange:-2,

      nextScene:"shopping"
    }

  ]
},
shopping:{

  background:"images/shopping.jpg",

  character:"images/char.2.png",

  text:"凌晨，小雲精疲力竭地躺在床上，卻毫無睡意，演算法似乎看穿了她，在各大平台上不斷推播 七天見效美白精華、不挨餓瘦身減肥藥，看著那些精緻模特兒，小雲的手指不自覺地在 加入購物車 與 立即購買 的按鈕上猶豫徘徊。她心裡反覆迴盪著一個聲音，只要買了這些，我是不是就會變得不一樣 ？",

  choices:[

    {
      text:"瘋狂下單不需要的東西",

      anxietyChange:2,

      nextScene:"result"
    },

    {
      text:"先留在購物車",

      anxietyChange:0,

      nextScene:"result"
    },

    {
      text:"退出軟體準備睡覺",

      anxietyChange:-2,

      nextScene:"result"
    }

  ]
},

result:{

  background:"black",

  character:"",

  text:"正在分析結果...\n\n請稍候。",

  choices:[

    {
      text:"查看結果",

      anxietyChange:0,

      nextScene:"ending"
    }

  ]
}




};




// 打字機效果
function typeWriter(text){

  sceneText.innerHTML = "";

  let i = 0;

  function typing(){

    if(i < text.length){

      sceneText.innerHTML += text.charAt(i);

      i++;

      setTimeout(typing, 40);
    }

  }

  typing();

}




// 顯示場景
function showScene(sceneName){

  const scene = scenes[sceneName];

  if(scene.background === "black"){

  background.style.backgroundImage = "none";

  background.style.backgroundColor = "black";

}

else{

  background.style.backgroundImage =
  `url('${scene.background}')`;

  background.style.backgroundColor = "transparent";

}


 if(scene.character === ""){

  character.style.display = "none";

}

else{

  character.style.display = "block";

  character.src = scene.character;

}


  typeWriter(scene.text);

  choicesDiv.innerHTML = "";



  scene.choices.forEach(choice => {

    const button = document.createElement("button");

    button.innerText = choice.text;

    button.classList.add("choice-btn");



    button.onclick = () => {

      anxiety += choice.anxietyChange;

      anxietyText.innerText = anxiety;

      updateEffects();



      if(choice.nextScene === "ending"){

        showEnding();

      }

      else{

        showScene(choice.nextScene);

      }

    };



    choicesDiv.appendChild(button);

  });

}




// 畫面變暗效果
function updateEffects(){

  darkOverlay.style.opacity =
  0.1+ anxiety * 0.03;

}




// 結局
function showEnding(){

  choicesDiv.innerHTML = "";
  character.style.display= "none";



  // 壞結局
  if(anxiety >= 8){

    background.style.backgroundImage =
    "url('images/badEnding.jpg')";

    character.src = "images/char.4.png";

    typeWriter(
      "【被鏡子吞沒】小雲最終還是沒能走出泥潭，她越來越依賴他人的評價，不敢拍照、不敢出門，每天在房間裡反覆修圖到深夜，極度害怕現實中別人的視線，畫面停留在她深夜獨自盯著發光的手機螢幕，鏡中的自己逐漸模糊…… 。"
    );

  }



  // 普通結局
  else if(anxiety >= 2){

    background.style.backgroundImage =
    "url('images/normalEnding.jpg')";

    character.src = "images/char.2.png";

    typeWriter(
      "【維持平衡】小雲依然會在意自己的外貌 ，看到別人精緻的限動還是會羨慕，但她開始理解不是每個人都一直在緊盯著自己。她仍然會焦慮，但你教會了她學著與這些情緒共存。最後，她和朋友一起輕鬆地走在校園中，雖然不完美，但步伐很踏實。"
    );

  }



  // 好結局
  else{

    background.style.backgroundImage =
    "url('images/goodEnding.jpg')";

    character.src = "images/char.1.png";

    darkOverlay.style.opacity = 0;

    typeWriter(
      "【真正看見自己】小雲逐漸減少了對社群媒體的依賴。她接受了自己的不完美、願意和朋友談論真實的心情，並把重心放回自己的實體生活。最後，她再度看向鏡子，這一次，她沒有立刻挑剔自己的黑眼圈或缺點，而是平靜、自信地笑了。"


    );

  }



  // 返回按鈕
  const restartBtn =
  document.createElement("button");

  restartBtn.innerText = "返回主頁";

  restartBtn.classList.add("choice-btn");



  restartBtn.onclick = () => {

    location.reload();

  };



  choicesDiv.appendChild(restartBtn);

}
