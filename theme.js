// 網頁一載入就先檢查上次是不是開著深色模式
if (localStorage.getItem("ting_theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// 頁面完全載入後，更新按鈕文字並綁定點擊事件
document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    // 根據目前狀態顯示「☀️ 淺色」或「🌙 深色」
    function updateButtonText() {
        if (document.body.classList.contains("dark-mode")) {
            toggleBtn.textContent = "☀️ 淺色";
        } else {
            toggleBtn.textContent = "🌙 深色";
        }
    }

    updateButtonText();

    // 點擊按鈕時切換深淺色，並把選擇存進瀏覽器
    toggleBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("ting_theme", "dark");
        } else {
            localStorage.setItem("ting_theme", "light");
        }
        updateButtonText();
    });
});

/* ==========================================
   滑鼠點擊：產生奶茶金星星粒子
========================================== */
document.addEventListener("click", function (e) {
    // 星星符號清單（每次隨機挑一種，更活潑）
    const symbols = ["✦", "✧", "⋆"];
    const star = document.createElement("span");
    star.className = "click-star";
    star.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    // 設定在滑鼠點擊的座標
    star.style.left = e.clientX + "px";
    star.style.top = e.clientY + "px";

    // 隨機給一點左右飄移距離 (-14px ~ +14px)
    const driftX = (Math.random() - 0.5) * 28;
    star.style.setProperty("--dx", driftX + "px");

    document.body.appendChild(star);

    // 動畫結束後自動移除，避免畫面累積多餘元素
    setTimeout(function () {
        star.remove();
    }, 750);
});

/* ==========================================
   全站共用：鳥寶路路今日心情隨機小彩蛋
========================================== */
document.addEventListener("DOMContentLoaded", function () {
    const moods = [
        "路路今天正在籠子裡跳來跳去！",
        "路路對你歪了歪頭，好像在問你是誰。",
        "路路剛剛偷聽了一首 J-POP，正在點頭打拍子。",
        "路路正在理羽毛，順便展現帥氣的側面。",
        "路路：「啾！（快去玩貪吃蛇挑戰最高分！）」",
        "路路正在偷吃食物。",
        "路路跑到燈上躲起來了!",
        "路路正在吱吱喳喳的唱歌~~~",
        "路路伸展腳丫，舒展筋骨。",
        "路路看起來有點想睡覺，正縮成一顆毛球。"
    ];

    // 建立左下角徽章與氣泡容器
    const widget = document.createElement("div");
    widget.className = "lulu-widget";

    const btn = document.createElement("button");
    btn.className = "lulu-btn";
    btn.type = "button";
    btn.title = "點一下看看路路的今日心情";
    btn.textContent = "🐦";

    const bubble = document.createElement("div");
    bubble.className = "lulu-bubble";

    widget.appendChild(btn);
    widget.appendChild(bubble);
    document.body.appendChild(widget);

    let hideTimer = null;
    let lastIndex = -1;

    btn.addEventListener("click", function () {
        // 避免連續兩次抽到同一句
        let index;
        do {
            index = Math.floor(Math.random() * moods.length);
        } while (index === lastIndex && moods.length > 1);
        lastIndex = index;

        bubble.textContent = moods[index];
        bubble.classList.add("show");

        // 4 秒後自動收起氣泡
        clearTimeout(hideTimer);
        hideTimer = setTimeout(function () {
            bubble.classList.remove("show");
        }, 4000);
    });
});
