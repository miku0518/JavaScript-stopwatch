const display = document.getElementById('stopwatch');
const startButton = document.getElementById('startbutton');
const stopButton = document.getElementById('stopbutton');
const resetButton = document.getElementById('resetbutton');

let startTime;    //スタートを押した時間を入れる変数
let elapsedTime = 0; //ストップしたときの経過時間を保存する箱
let intervalId; //アラームの番号を入れる箱

function displaytime() {
  const currentTime = new Date(Date.now() - startTime +  elapsedTime );
  const h = String(currentTime.getHours()-9).padStart(2);
  const m = String(currentTime.getMinutes()).padStart(2);
  const s = String(currentTime.getSeconds()).padStart(2);
  const ms = String(Math.floor(currentTime.getMilliseconds() / 100));

  display.textContent = `${h}:${m}:${s}:${ms}`;
  intervalId = setTimeout(displaytime, 100);
}

startButton.addEventListener('click',() => {    //クリックされたら中の処理が行われる
  startButton.disabled = true;    //スタートボタンを無効化(2回目は押せなくなる)
  stopButton.disabled = false;   //スットプボタンは有効化になる
  resetButton.disabled =true;   //リセットボタンも有効化になる
  startTime = Date.now();     //スタートボタンに今の時間を代入（ミリ秒)
  displaytime(); 
});

stopButton.addEventListener('click',function() {
  startButton.disabled = false;
  stopButton.disabled = true;
  resetButton.disabled = false;
  clearTimeout(intervalId);    //0.1秒ごとに呼ばれてるdisplaytimeが停止するので時間が途中で止まる
  elapsedTime += (Date.now() - startTime);  //elapsedTimeにはスタートボタンを押してからの経過時間が代入される
});

resetButton.addEventListener('click',function() {
  startButton.disabled = false;
  stopButton.disabled = true;
  resetButton.disabled = true;
  display.textContent = '0:0:0:0';  //リセットボタンがクリックされたら、HTMLの表示の部分は全部0にする
  elapsedTime = 0;  //  リセットボタンがクリックされたら経過時間は0で表す
})