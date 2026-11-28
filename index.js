
require('dotenv').config();

const {
    Client,
    GatewayIntentBits,
    Events,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle
} = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.once(Events.ClientReady, bot => {
    console.log(`ROMANIA ESPORTS BOT online: ${bot.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {
    try {
        // COMANDA PANOU
        if (interaction.isChatInputCommand()) {
            if (interaction.commandName !== 'panou') return;

            const embed = new EmbedBuilder()
                .setColor('#168BFF')
                .setTitle('🔵 ROMANIA ESPORTS')
                .setDescription(
                    '**GĂSEȘTE-ȚI ECHIPA!**\n\n' +
                    'Alege platforma pe care joci și începe recrutarea.\n\n' +
                    '🏆 Competiție • Respect • Performanță'
                )
                .addFields({
                    name: 'FORMATE DISPONIBILE',
                    value: '`1v1` • `2v2` • `5v5`'
                })
                .setFooter({
                    text: 'ROMANIA ESPORTS • Official Recruitment'
                });

            const row = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId('recruit_pc')
                    .setLabel('PC')
                    .setEmoji('🖥️')
                    .setStyle(ButtonStyle.Primary),
                new ButtonBuilder()
                    .setCustomId('recruit_mobile')
                    .setLabel('MOBILE')
                    .setEmoji('📱')
                    .setStyle(ButtonStyle.Primary)
            );

            return await interaction.reply({
                embeds: [embed],
                components: [row]
            });
        }

        // BUTOANE
        if (!interaction.isButton()) return;

        // ALEGERE PC SAU MOBILE
        if (
            interaction.customId === 'recruit_pc' ||
            interaction.customId === 'recruit_mobile'
        ) {
            const platform = interaction.customId === 'recruit_pc'
                ? 'PC'
                : 'MOBILE';

            const embed = new EmbedBuilder()
                .setColor('#168BFF')
                .setTitle('🎮 ALEGEREA MODULUI')
                .setDescription(
                    `Platformă selectată: **${platform}**\n\n` +
                    'Alege modul în care vrei să participi:'
                );

            const row = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId(`format_${platform}_1v1`)
                    .setLabel('1v1')
                    .setStyle(ButtonStyle.Primary),
                new ButtonBuilder()
                    .setCustomId(`format_${platform}_2v2`)
                    .setLabel('2v2')
                    .setStyle(ButtonStyle.Primary),
                new ButtonBuilder()
                    .setCustomId(`format_${platform}_5v5`)
                    .setLabel('5v5')
                    .setStyle(ButtonStyle.Primary)
            );

            return await interaction.update({
                embeds: [embed],
                components: [row]
            });
        }

        // ALEGERE 1V1 / 2V2 / 5V5
        if (interaction.customId.startsWith('format_')) {
            const [, platform, format] = interaction.customId.split('_');

            const embed = new EmbedBuilder()
                .setColor('#168BFF')
                .setTitle('🏆 DETALII RECRUTARE')
                .setDescription(
                    `**Platformă:** ${platform}\n` +
                    `**Mod de joc:** ${format}\n\n` +
                    'Ce cauți?'
                );

            const row = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setCustomId(`looking_team_${platform}_${format}`)
                    .setLabel('CAUT ECHIPĂ')
                    .setStyle(ButtonStyle.Success),
                new ButtonBuilder()
                    .setCustomId(`looking_player_${platform}_${format}`)
                    .setLabel('CAUT JUCĂTOR')
                    .setStyle(ButtonStyle.Primary)
            );

            return await interaction.update({
                embeds: [embed],
                components: [row]
            });
        }

        // CAUT ECHIPĂ / CAUT JUCĂTOR
        if (
            interaction.customId.startsWith('looking_team_') ||
            interaction.customId.startsWith('looking_player_')
        ) {
            const parts = interaction.customId.split('_');
            const type = parts[1];
            const platform = parts[2];
            const format = parts[3];

            const embed = new EmbedBuilder()
                .setColor('#168BFF')
                .setTitle('📊 PROFILUL JUCĂTORULUI')
                .setDescription(
                    `**Platformă:** ${platform}\n` +
                    `**Mod:** ${format}\n` +
                    `**Căutare:** ${type === 'team' ? 'Echipă' : 'Jucător'}\n\n` +
                    'Următorul pas: configurarea rankului și KD-ului.'
                );

            await interaction.update({
                embeds: [embed],
                components: []
            });
        }

    } catch (error) {
        console.error('Eroare la interacțiune:', error);

        if (!interaction.replied && !interaction.deferred) {
            await interaction.reply({
                content: 'A apărut o eroare. Încearcă din nou.',
                ephemeral: true
            }).catch(() => {});
        }
    }
});

client.login(process.env.DISCORD_TOKEN);
