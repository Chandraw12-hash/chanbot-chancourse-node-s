require("dotenv").config()
const Chanbot = require("./app/Chanbot");

const token = process.env.TELEGRAM_TOKEN
const options = {
    polling: true
}

console.log("starting Chanbot...")
const chanbot = new Chanbot(token, options)

const main = () => {
    console.log("checking feature..")
    chanbot.getHelp();
    chanbot.getSticker();
    chanbot.getGreeting();
    chanbot.getFollow();
    chanbot.getQuotes();
    chanbot.getNews();
    chanbot.getQuake();
    console.log('feature ready')
}
main()
console.log("Chanbot is ready now")