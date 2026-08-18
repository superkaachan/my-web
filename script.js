const messages = [
  "今日も一歩進んだね！✨",
  "プログラミング、意外と楽しいでしょ😎",
  "その調子！🚀",
  "Webサイト作りって面白い🎨",
  "次は何を作ろうかな？🤔",
  "IT苦手でも、作りながら覚えれば大丈夫"
];

let count = 0;

function talkToChappy() {
  const name = 
  document.getElementById("name").value;

  if (name === ""){
    document.getElementById("message").textContent = 
    "名前を入力してね😊";
    return;
  }


  document.getElementById("message").textContent =
  name + "さんこんにちは！✨　今日も一緒にWebサイトを作ろう！";
}

function answerQuestion() {
  const question = document.getElementById("question").value;
  const chat = document.getElementById("chat");

  if (question === "") {
    return;
  }

  //あなたの質問を表示
  const userMessage = document.createElement("p");
  userMessage.className = "user-message";
  userMessage.textContent = "あなた：" + question;
  chat.appendChild(userMessage);

  //チャッピーの返事を決める
  let reply = "";

  if (question.includes("こんにちは")) {
    reply = "こんにちは！😄今日もWeb製作を楽しもう！";
  } else if (question.includes("好き")) {
    reply = "好きなものを見つけるのって楽しいよね✨";
  } else if (question.includes("勉強")) {
    reply = "少しずつ続けるのが一番のコツだよ📚";
  } else {
    reply = "なるほど！ ｢" + question +" ｣について聞いてくれてたんだね😄";
  }

  //チャッピーの返事を表示
  const chappyMessage = document.createElement("p");
  chappyMessage.className = "chappy-message";
  chappyMessage.textContent = "チャッピー：" + reply;
  chat.appendChild(chappyMessage);

  //入力欄を空にする

  document.getElementById("question").value = "";
}