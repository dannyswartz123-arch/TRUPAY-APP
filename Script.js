let points = 0;

// === AdMob Setup ===
document.addEventListener('deviceready', () => {
    // Initialize AdMob (test ads first)
    admob.banner.config({
        id: "ca-app-pub-3940256099942544/6300978111", 
        isTesting: true, 
        autoShow: true
    });
    admob.banner.prepare();

    admob.rewardvideo.config({
        id: "ca-app-pub-3940256099942544/5224354917",
        isTesting: true,
        autoShow: false
    });
    admob.rewardvideo.prepare();
});

// === Game Logic ===
function collectCoin() {
    points += 1;
    updatePoints();
    // Animate coin click
    const coin = document.getElementById("coin");
    coin.style.transform = "scale(1.2)";
    setTimeout(() => coin.style.transform = "scale(1)", 100);
}

function showAd() {
    admob.rewardvideo.isReady((ready) => {
        if (ready) {
            admob.rewardvideo.show();
        } else {
            alert("Ad not ready, try again!");
        }
    });
}

// Reward after ad
document.addEventListener('onAdReward', (e) => {
    points += 5; // bonus points
    updatePoints();
    alert("You earned 5 bonus points!");
});

function redeemPoints() {
    if (points >= 10) {
        points -= 10;
        updatePoints();
        // Here you would integrate PayPal/airtime logic
        alert("Redeemed 10 points! Payment processed.");
    } else {
        alert("You need at least 10 points to redeem.");
    }
}

function updatePoints() {
    document.getElementById("points").innerText = "Points: " + points;
}
