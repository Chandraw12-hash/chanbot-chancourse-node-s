const TelegramBot = require("node-telegram-bot-api")
const commands = require("../libs/commands")
const { helpTextMessage, nvalidCommandMessage, InvalidCommandMessage } = require("../libs/constant");

class Chanbot  extends TelegramBot{
    constructor(token, options) {
        super(token, options)
        this.on("message", (data) => {
          console.log(`Invalid Command Executued By ${data.from.first_name} => ${data.text}`)
          const isInCommand = Object.values(commands).some(keyword => keyword.test(data.text))
          if(!isInCommand) {
            this.sendMessage(data.from.id, InvalidCommandMessage, {
              reply_markup: {
                inline_keyboard: [
                  [
                    {
                      text: "Panduan Pengguna",
                      callback_data: "go_to_help"
                    }
                  ]
                ]
              }
            })
          }
        })
        this.on("callback_query", (callback) => {
          const callbackName = callback.data
          if(callbackName == "go_to_help") {
            this.sendMessage(callback.from.id, helpTextMessage)
          }
        })
    }
    getSticker() {
        this.on("sticker", (data) => {
          console.log("getStricker Executed by" + data.from.first_name)
            this.sendMessage(data.from.id, data.sticker.emoji)
        })
    }
    getGreeting() {
        this.onText(commands.greeting, (data) => {
          console.log("getGreeting Executed by" + data.from.first_name);
          this.sendMessage(data.from.id, "hallo jugaa broo");
        });
    }
    getFollow() {
        this.onText(commands.follow, (data, after) => {
          console.log("getFollow Executed by" + data.from.first_name);
          this.sendMessage(data.from.id, `kata-katamu:${after[1]}`);
        });
    }
    getQuotes() {
      this.onText(commands.quote, async (data) => {
        console.log("getQuotes Executed by" + data.from.first_name);
        const quoteEndpoint = "https://api.kanye.rest/";
        try {
          const apiCall = await fetch(quoteEndpoint);
          const { quote } = await apiCall.json();

          this.sendMessage(data.from.id, quote);
        } catch (error) {
          console.error(error);
          this.sendMessage(data.from.id, "maaf silahkan coba lagi");
        }
      });
    }
    getNews() {
        this.onText(commands.news, async (data) => {
          console.log("getNews Executed by" + data.from.first_name);
          const newsEndpoint ="https://jakpost.vercel.app/api/category/indonesia";
          this.sendMessage(data.from.id, "Mohon tunggu sebentar");
          try {
            const apiCall = await fetch(newsEndpoint);
            const response = await apiCall.json();
            const maxNews = 2;

            for (let i = 0; i < maxNews; i++) {
              const news = response.posts[i];
              const { title, image, headline } = news;
              this.sendPhoto(data.from.id, image, {
                caption: `Judul: ${title}\n\nHeadline: ${headline}`,
              });
            }
          } catch (error) {
            console.error(error);
          }
        }); 
    }
    getQuake() {
        const quakeEndpoint = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json"
        try {
            this.onText(commands.quake, async (data) => {
              console.log("getQuake Executed by" + data.from.first_name);
                const apiCall = await fetch(quakeEndpoint)
                const response = await apiCall.json()
                const {gempa} = response.Infogempa
                const {Tanggal, Magnitude, Wilayah, Jam, Kedalaman, Shakemap } = gempa
                const imgSourceUrl = "https://data.bmkg.go.id/DataMKG/TEWS/" +
                Shakemap

                this.sendPhoto(data.from.id, imgSourceUrl, {
                  caption: `Info gempa terbaru ${Tanggal} / ${Jam}:

Wilayah : ${Wilayah}
Besaran : ${Magnitude} SR
Kedalaman: ${Kedalaman}
`,
                });

            })
        } catch (error) {
            console.error(error)
        }
    }
    getHelp() {
      this.onText(commands.help, async(data) => {
        this.sendMessage(data.from.id, helpTextMessage)
      })
    }
}

module.exports = Chanbot