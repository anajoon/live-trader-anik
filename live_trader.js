console.log("🚀 Live Trader Bot is starting...");

async function main() {
    try {
        console.log("🔄 Bot is running...");

        setInterval(() => {
            console.log("⏳ Bot heartbeat: still alive...");
        }, 10000);

    } catch (err) {
        console.error("❌ Error in bot:", err);
    }
}

main();
