const TelegramBot = require('node-telegram-bot-api');

const TOKEN = "7673187016:AAG2oyZw08MNNFdM6sND_U5ABgR-EmEhAJ4"

const bot = new TelegramBot(TOKEN, {polling: true});

bot.setMyCommands([
    {command: '/start', description: 'Начальное приветствие'},
    {command: '/info', description: 'Информация о боте'},
])


const genOptions = {
    reply_markup: JSON.stringify({
        inline_keyboard: [
            [{text: 'Что представляет проект', callback_data: 'what_about'}],
            [{text: 'Команда проекта', callback_data: 'command'}],
            [{text: 'Сотрудничество и контакты CEO', callback_data: 'contacts'}],
        ]
    })
}

const menu = {
    reply_markup: JSON.stringify({
        inline_keyboard: [
            [{text: 'Главное меню', callback_data: 'menu'}],
        ]
    })
}

const about = {
    reply_markup: JSON.stringify({
        inline_keyboard: [
            [{text: 'Что такое блокчейн?', callback_data: 'whats_blockchain'}, {text: 'Как это будет выглядеть?', callback_data: 'how_to_appear'}],
            [{text: 'Архтектура', callback_data: 'architecture'}],
            [{text: 'Главное меню', callback_data: 'menu'}],
        ]
    })
}


const start = () => {

    bot.on('message', async msg => {
        const text = msg.text;
        const chatId = msg.chat.id;

        if (text == '/start') {
        return bot.sendMessage(chatId, `Здравствуйте, ${msg.from.first_name}! 👋 \nЯ официальный представитель стартапа HealBlock, системы нового поколения. У меня вся актуальная информация о проекте. Что Вас интересует?`, genOptions)
        }


    })

    bot.on('callback_query', async (msg) => {
        const data = msg.data;
        const chatId = msg.message.chat.id;

        try {

            if (data == 'what_about') {
                await bot.sendMessage(chatId, 'HealBlock - это медицинская информационная система (МИС) с применением технологии блокчейн для хранения и обмена медицинских данных и автоматизация процессов в здравоохранении такие как страховаые выплаты. \n\nМы делаем упор на безопастность, удобство врачей и интеграцию в уже существующие системы, обеспечивая плавный переход к новым технологиям. Помимо этого в целях сотрудничество с фармкомпаниями и комфорт пациентов при обращениях. Верим, что в наших силах избавить поликлиники от очередей', about);
            };

            if (data == 'command') {
                await bot.sendMessage(chatId, 'На данный момент в команде только один человек - Алишер Маулетович, студент 2 курса Лечебного дела. Он у нас разносторонне развитый и завидный молодой человек', menu);
            }

            if (data == 'contacts') {
                await bot.sendMessage(chatId, 'По любым вопросам и в любое время суток, особенно если хотите вместе с нами сделать что то великое. \nTelegram: @geldhalter \nGmail: wilmay6@icloud.com \nVK: https://vk.com/soulmaste \nX: https://x.com/im_alisherr?s=21 \nLinkedIn: http://linkedin.com/in/alisher-ayupov-49131838a', menu);
            }

            if (data == 'menu') {
                await bot.sendMessage(chatId, 'Вы в главном меню! \nНе забудьте подписаться на канал моего создателя) \nhttps://t.me/damnwhiplash', genOptions);
            }

            if (data == 'whats_blockchain') {
                bot.sendMessage(chatId, `Представьте себе строгую последовательность блоков информации, которые четко связаны между собой. Это и будет блокчейн, где невозможно заменить или удалить информацию, ведь вся последовательность нарушится. 

Это сеть без центрального регулятора и сервера. И как следствия - стабильность, безопасность и прозрачность. Какая бы информация ни была она будет хранится в зашифрованном виде так называемого хеша строго определенной длины. 

Алгоритм консенсуса обеспечит достоверность всех хранящихся данных. И более того благодаря соединение всей этой информации между собой подобно поезду, её невозможно изменить или удалить. `, menu)
            }

            if (data == 'how_to_appear') {
                bot.sendMessage(chatId, 'На начальном этапе наш блокчейн должен быть незаметным слоем поверх уже существующей системы, который будет только добавлять стабильность, безопасность и контроль данными. Позже уже разработаем свой UX и сможем сделать полноценную МИС.', menu)
            }

            if (data == 'architecture') {
                bot.sendMessage(chatId, `Основа - блокчейн Hyperledger Fabric, который мы будем настраивать под себя, благодаря модульности системы. Тип контроля доступа - консорциумный, что обеспечивается канальной системой Fabric. Слои: 

1. блокчейн с хешами, ID и правами доступа
2. оффчейн-база — тяжелые файлы в облаке (в начале) и IPFS. А также база данных legacy-системы. 

Так, нет необходимости мигрировать все данные в наш блокчейн при запуске пилотного проекта. 

Модель доступа и шифрования данных — homomorphic encryption, позволяющее анализировать данные пациентов не расшифровывая их, а также ZKP, позволяющее подтверждать транзакции, не расшифровывая их (под вопросом, тк требовательно к оборудованию). Метод PKI для сертификации, аутентификации и шифровании данных.

Ноды — врачи с их ПК. Администраторы каналов — главврачи, способные менять политику каналов, добавлять новые узлы и организации. 

Механизм консенсуса — PBFT Fabric, либо менее требовательный CFT.`, menu)
            }

            return bot.answerCallbackQuery(msg.id)
        } catch(e) {
            console.log(e, 'что то пошло не так');
        }



    })
}

start()