import 'dotenv/config'
import { Client,  GatewayIntentBits, } from 'discord.js';
import { run } from './script';

const client = new Client({ intents: [GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent] });

client.on('messageCreate', (message) => {
    if(message.author.bot) return
    if(message.content.startsWith('create')){
        const url = message.content.split('create')[1]
        return message.reply({
            content:`generating short id ${url}`
        })
    }
   message.reply({
    content:'hello from bot this a discord chatbot'
   })

  
    
})

client.on("interactionCreate",(integration)=>{
    console.log(integration);
    integration.reply("pong !!")
    
})
client.login(process.env.TOKEN)