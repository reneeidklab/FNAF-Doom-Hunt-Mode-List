
// ==========================================
// FNAF DOOM — HUNT MODE
// ==========================================

// ------------------------------------------
// DESAFIOS
// ------------------------------------------

const challenges = [
    { id: 'c-1', title: 'Perfect Scalding Springtrap Hopeless', creator: 'FNAF 3 Doom: Hyper Scalding Trouble', points: 10000, tag: 'Extremo', color: 'purple', skill: '', description: 'https://gamejolt.com/games/fnaf3voipdum/1095414' },
    { id: 'c-2', title: 'Perfect Scalding Springtrap', creator: 'FNAF 3 Doom: Hyper Scalding Trouble', points: 6373, tag: 'Extremo', color: 'purple', skill: '', description: 'https://gamejolt.com/games/fnaf3voipdum/1095414' },
    { id: 'c-3', title: 'Hyper Scalding Springtrap', creator: 'FNAF 3 Doom: Hyper Scalding Trouble', points: 4896, tag: 'Extremo', color: 'purple', skill: '', description: 'https://gamejolt.com/games/fnaf3voipdum/1095414' },
	{ id: 'c-4', title: 'Golden Freddy', creator: 'FNAF SL Reloaded', points: 4061, tag: 'Extremo', color: 'purple', skill: '', description: 'https://gamejolt.com/games/fnafdmr/1076579' },
    { id: 'c-5', title: 'Night 6', creator: 'FNAF 1 Renovation V5', points: 3513, tag: 'Extremo', color: 'purple', skill: '', description: 'https://gamejolt.com/games/FNAFDOOMRENOVATION/421549' },
    { id: 'c-6', title: 'Golden Freddy', creator: 'FNAF 4 Reloaded', points: 3240, tag: 'Extremo', color: 'purple', skill: '', description: 'https://gamejolt.com/games/fnafdmr/1076579' },
    { id: 'c-7', title: 'Ultimate Foxy', creator: "Five Nights at Freddy's Doom Old", points: 3120, tag: 'Muito Difícil', color: 'red', skill: '', description: 'https://gamejolt.com/games/FiveNightsAtFreddys1Doom/228159' },
    { id: 'c-8', title: 'Night 6', creator: "Five Nights at Freddy's 3 Doom Old", points: 2823, tag: 'Muito Difícil', color: 'red', skill: '', description: 'https://gamejolt.com/games/FiveNightsAtFreddys3Doom/228169' },
    { id: 'c-9', title: 'Scalding Springtrap', creator: "Five Nights at Freddy's 3 Doom Remake", points: 2588, tag: 'Muito Difícil', color: 'red', skill: '', description: 'https://gamejolt.com/games/FiveNightsAtFreddys3Doom/228169' },
    { id: 'c-10', title: 'Strike Laser Foxy', creator: "Five Nights at Freddy's Doom Remake V4", points: 2397, tag: 'Muito Difícil', color: 'red', skill: '', description: 'https://gamejolt.com/games/FiveNightsAtFreddys1Doom/228159' },
    { id: 'c-11', title: 'Night 7', creator: 'The Joy Of Creation Doom Remastered V2', points: 2239, tag: 'Muito Difícil', color: 'red', skill: '', description: 'https://gamejolt.com/games/TjocDoom/689165' },
    { id: 'c-12', title: 'Night 7', creator: "Five Nights at Freddy's 2 Doom Reborn V2", points: 2104, tag: 'Muito Difícil', color: 'red', skill: '', description: 'https://gamejolt.com/games/F2DMHelpWanted/879899' },
    { id: 'c-13', title: 'Night 5 Hard Mode', creator: 'FNAF Doom Movie', points: 1989, tag: 'Difícil', color: 'orange', skill: '', description: 'https://gamejolt.com/games/FNaFMovieDoom/896445' },
    { id: 'c-14', title: 'ONAF 1 Hard Boiled Mode', creator: 'ONAF Doom', points: 1888, tag: 'Difícil', color: 'orange', skill: '', description: 'https://gamejolt.com/games/onafdoomcollection/910065' },
    { id: 'c-15', title: 'Night 6', creator: 'The Joy Of Creation Doom Remastered V2', points: 1799, tag: 'Difícil', color: 'orange', skill: '', description: 'https://gamejolt.com/games/TjocDoom/689165' },
    { id: 'c-16', title: 'Night 6', creator: "Five Nights at Freddy's 4 Doom", points: 1720, tag: 'Difícil', color: 'orange', skill: '', description: 'https://gamejolt.com/games/FiveNightsAtFreddys4Doom/230296' },
    { id: 'c-17', title: 'BB is Pissed', creator: "Five Nights at Freddy's 2 Doom Remake", points: 1649, tag: 'Difícil', color: 'orange', skill: '', description: 'https://gamejolt.com/games/FiveNightsAtFreddys2Doom/228163' },
    { id: 'c-18', title: 'Golden Freddy', creator: "Five Nights at Freddy's 2 Doom Remake", points: 1586, tag: 'Difícil', color: 'orange', skill: '', description: 'https://gamejolt.com/games/FiveNightsAtFreddys2Doom/228163' },
    { id: 'c-19', title: 'Night 8', creator: "Five Nights at Freddy's 2 Doom Reborn V2", points: 1528, tag: 'Difícil', color: 'orange', skill: '', description: 'https://gamejolt.com/games/F2DMHelpWanted/879899' },
    { id: 'c-20', title: 'Night 5', creator: "Baby's Nightmare Circus Doom", points: 1475, tag: 'Médio', color: 'yellow', skill: '', description: 'https://gamejolt.com/games/BNCDM/757139' },
    { id: 'c-21', title: 'Night 8', creator: 'The Joy Of Creation Doom Remastered V2', points: 1427, tag: 'Médio', color: 'yellow', skill: '', description: 'https://gamejolt.com/games/TjocDoom/689165' },
    { id: 'c-22', title: 'Night 7', creator: 'Into the Pit 2 Doom Legacy V2', points: 1382, tag: 'Médio', color: 'yellow', skill: '', description: 'https://gamejolt.com/games/itpdoomcollection/788452' },
    { id: 'c-23', title: 'Running In Circles', creator: "Baby's Nightmare Circus Doom", points: 1341, tag: 'Médio', color: 'yellow', skill: '', description: 'https://gamejolt.com/games/BNCDM/757139' },
    { id: 'c-24', title: 'Night 6', creator: 'FNAF 1 Reloaded', points: 1303, tag: 'Médio', color: 'yellow', skill: '', description: 'https://gamejolt.com/games/fnafdmr/1076579' },
    { id: 'c-25', title: 'Horror Night', creator: "Fredbear's Family Diner 2 Doom", points: 1267, tag: 'Moderado', color: 'green', skill: '', description: 'https://gamejolt.com/games/FFD2/702058' },
    { id: 'c-26', title: 'Spider Night', creator: "Fredbear's Family Diner 2 Doom", points: 1234, tag: 'Moderado', color: 'green', skill: '', description: 'https://gamejolt.com/games/FFD2/702058' },
    { id: 'c-27', title: 'Night 5', creator: 'FNAF 4 Doom', points: 1203, tag: 'Moderado', color: 'green', skill: '', description: 'https://gamejolt.com/games/FiveNightsAtFreddys4Doom/230296' }
];


// ------------------------------------------
// JOGADORES
// ------------------------------------------

// Edite manualmente este array para atualizar o leaderboard.

const players = [
    { name: 'JoyKill', points: 34598 },
    { name: 'Mr57', points: 10329 },
    { name: 'ReneeIDK', points: 1427 }
];


// ------------------------------------------
// UTILITÁRIOS
// ------------------------------------------

// Evita que caracteres especiais quebrem o HTML.

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}


// ------------------------------------------
// MODO DA SEMANA
// ------------------------------------------

const weeklyChallenge = challenges[3];

function renderWeekly() {
    document.querySelector('#weeklyTitle').textContent =
        weeklyChallenge.title;

    document.querySelector('#weeklyDescription').textContent =
        weeklyChallenge.description;

    document.querySelector('#weeklyDifficulty').textContent =
        `${weeklyChallenge.tag} · ${weeklyChallenge.skill}`;

    document.querySelector('#weeklyPoints').textContent =
        `${weeklyChallenge.points} pontos`;
}


// ------------------------------------------
// LISTA DE DESAFIOS
// ------------------------------------------

function renderChallenges() {
    const search = document.querySelector('#search');
    const challengeList = document.querySelector('#challengeList');

    const query = search.value.toLowerCase();

    const filteredChallenges = challenges.filter(challenge => {
        const searchableText =
            `${challenge.title} ${challenge.creator} ${challenge.tag}`;

        return searchableText.toLowerCase().includes(query);
    });

    challengeList.innerHTML = filteredChallenges.map(challenge => {
        const rank = String(challenges.indexOf(challenge) + 1).padStart(2, '0');

        return `
            <article class="challenge">

                <div class="rank">${rank}</div>

                <div class="challenge-main">
                    <h3>${escapeHTML(challenge.title)}</h3>

                    <p>por ${escapeHTML(challenge.creator)}</p>

                    <span class="tag ${challenge.color}">
                        ${escapeHTML(challenge.tag)}
                    </span>

                    <span class="skill">
                        ${escapeHTML(challenge.skill)}
                    </span>

                    <p class="description">
                        ${escapeHTML(challenge.description)}
                    </p>
                </div>

                <strong class="points">
                    ${challenge.points}
                    <small>pontos</small>
                </strong>

            </article>
        `;
    }).join('') || '<p class="muted">Nenhum desafio encontrado.</p>';
}


// ------------------------------------------
// LEADERBOARD
// ------------------------------------------

function renderPlayers() {
    const leaderboard = document.querySelector('#leaderboard');

    const sortedPlayers = [...players].sort((a, b) => {
        return b.points - a.points ||
            a.name.localeCompare(b.name);
    });

    leaderboard.innerHTML = sortedPlayers.map((player, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${escapeHTML(player.name)}</td>
            <td><strong>${player.points}</strong></td>
        </tr>
    `).join('') || `
        <tr>
            <td colspan="3" class="empty">
                Ainda não há jogadores no placar.
            </td>
        </tr>
    `;
}


// ------------------------------------------
// EVENTOS
// ------------------------------------------

document.querySelector('#search').addEventListener('input', renderChallenges);


// ------------------------------------------
// INICIALIZAÇÃO
// ------------------------------------------

renderWeekly();
renderChallenges();
renderPlayers();
