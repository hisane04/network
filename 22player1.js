        var myAudio = document.getElementById("myAudio");
        var btnPlay = document.getElementById("btnPlay");
        var volInfo = document.getElementById("volInfo");
        var volRangeBar = document.getElementById("volRangeBar");
        var infoPanel = document.getElementById("infoPanel");
        var progressBar = document.getElementById("progressBar");
        var musicList = document.getElementById("musicList");


        var infoText = infoPanel.children[2];
        var infoTime = infoPanel.children[0];

        //console.log(infoText);

        var s = 1000;



        setInitVolume(); //呼叫設定初始音量函數

        //myAudio.volume = 0.8;  //預設音量

        function changeMusic() {
             //console.log(musicList.children[musicList.selectedIndex].value);

            //musicList.children[musicList.selectedIndex]

            myAudio.src = musicList.children[musicList.selectedIndex].value;
          
            myAudio.load();
            if (btnPlay.innerHTML == ";") {
                
                myAudio.onload=playAudio();

            }
        }



        function setMusicTime() {
            myAudio.currentTime = progressBar.value / s;
        }



        //取得時間格式
        function getTimeFormat(t) {

            var min = Math.floor(t / 60);
            var sec = Math.floor(t) % 60;

            min = min < 10 ? "0" + min : min;
            sec = sec < 10 ? "0" + sec : sec;

            return min + ":" + sec;

        }

        //更新播放時間與進度
        function updateAudioInfo() {
            var duration = Number.isFinite(myAudio.duration) ? myAudio.duration : 0;
            infoTime.innerHTML = getTimeFormat(myAudio.currentTime) + "/" + getTimeFormat(duration);
            progressBar.max = duration * s;
            progressBar.value = myAudio.currentTime * s;

            var w = duration > 0 ? myAudio.currentTime / duration * 100 : 0;
            progressBar.style.background = `linear-gradient(to right, rgb(197, 7, 0) ${w}% , rgb(236,235,234) ${w}%)`;
        }

        myAudio.addEventListener("loadedmetadata", updateAudioInfo);
        myAudio.addEventListener("timeupdate", updateAudioInfo);

        //設定初始音量
        function setInitVolume() {
            volRangeBar.value = volInfo.value;
            setVolumeByRangeBar();
        }

        //用RangeBar調音量
        function setVolumeByRangeBar() {
            myAudio.volume = volRangeBar.value / volRangeBar.max;
            volInfo.value = volRangeBar.value;

            volRangeBar.style.background = `linear-gradient(to right, orange ${volRangeBar.value}%, rgb(197, 196, 196) ${volRangeBar.value}%)`;

        }

        //用按鈕調音量
        function setVolume(v) {
            volRangeBar.value = parseInt(volRangeBar.value) + v;
            setVolumeByRangeBar();

            /*  myAudio.volume = myAudio.volume + v / 100;
 
             volInfo.value = Math.floor(myAudio.volume * 100); */
        }

        //設定靜音
        function setMute() {

            myAudio.muted = !myAudio.muted;
        }


        //快轉及倒轉功能
        function changeTime(s) {
            myAudio.currentTime += s;
        }

        /*  //倒轉功能
         function backward() {
             myAudio.currentTime -= 5;
         }
 
         //快轉功能
         function forward() {
             myAudio.currentTime +=5;
         } 

        //倒轉功能
        function backward() {
            myAudio.currentTime -= 5;
        }

        */
        //停止音樂功能
        function stopAudio() {
            pauseAudio();
            myAudio.currentTime = 0;
            infoText.innerHTML = "音樂停止";
        }


        //toggle play and pause

        //播放音樂功能
        async function playAudio() {
            try {
                await myAudio.play();
                btnPlay.innerHTML = ";";
                btnPlay.onclick = pauseAudio;
                infoText.innerHTML = "播放音樂";
            } catch (error) {
                infoText.innerHTML = "無法播放音樂，請確認音檔是否存在";
                console.error("播放音樂失敗：", error);
            }
        }

        //暫停音樂功能
        function pauseAudio() {
            myAudio.pause();
            btnPlay.innerHTML = "4";
            btnPlay.onclick = playAudio;
            infoText.innerHTML = "音樂暫停";
        } 