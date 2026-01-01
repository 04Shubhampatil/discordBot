import 'dotenv/config'
import { Client, GatewayIntentBits } from 'discord.js'
import run from './service/aiRes.js'
import { nanoid } from 'nanoid'
import UrlModel from './utils/urlModel.js'
import database from "./utils/db.js";

database();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
})

client.on('messageCreate', async (message) => {
  if (message.author.bot) return

  const text = message.content.trim()
  if (!text) return

  //^ URL SHORTENER COMMAND

  if (text.startsWith('create')) {
    const url = text.split('create')[1]?.trim()

    if (!url) {
      return message.reply('Provide a valid URL.')
    }

    const id = nanoid(8)

    await UrlModel.create({
      shortId: id,
      redirectUrl: url
    })

    return message.reply(`Short URL created:\nhttp://localhost:5000/${id}`)
  }

  //? AI CHAT RESPONSE

  const prompt = `Reply as a chatbot. Content must be 1000 characters or fewer. User said: ${text}`

  try {
    const reply = await run(prompt)
    await message.reply(reply)
  } catch (err) {
    console.error('AI error:', err)
    await message.reply('Error generating response')
  }
})

client.on('interactionCreate', (interaction) => {
  interaction.reply('pong !!')
})

client.login(process.env.TOKEN)
