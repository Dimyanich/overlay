const ps = new BroadcastChannel('panel_status');
const pl = new BroadcastChannel('player_list');
const cl = new BroadcastChannel('class_list');
const gi = new BroadcastChannel('game_info');
const gp = new BroadcastChannel('game_phase');

const killedPlayers = [];
const votedPlayers = [];

$(document).ready(function () {
    var element = document.getElementsByTagName("body")[0];
});
let killedOrder = [];
let votedOrder = [];
pl.onmessage = (event) => {
    const player_list = event.data.split('|');
    document.getElementById(player_list[0]).querySelectorAll('.nick')[0].innerHTML = player_list[1];
    document.getElementById(player_list[0]).querySelectorAll('.photo')[0].style.backgroundImage = 'url("content/photo/' + player_list[1] + '.png")';
};

cl.onmessage = (event) => {
    const class_list = event.data.split('|');
    const playerId = class_list[0];
    const playerClasses = class_list[1].split(' ');

    // Обновление классов игрока
    document.getElementById(playerId).setAttribute('class', class_list[1]);

    // Обновление порядка нажатий для killed, voted и deleted
    const statusElement = document.getElementById(playerId).querySelector('.status');
    if (playerClasses.includes('killed')) {
        if (!killedOrder.includes(playerId)) {
            killedOrder.push(playerId);
        }
        // Добавляем надпись "УБИТ"
        statusElement.innerText = "Убит";
        statusElement.style.visibility = "visible";
    } else {
        killedOrder = killedOrder.filter(id => id !== playerId);
        // Убираем надпись "УБИТ"
        if (statusElement.innerText === "Убит") {
            statusElement.innerText = "";
            statusElement.style.visibility = "hidden";
        }
    }

    if (playerClasses.includes('voted')) {
        if (!votedOrder.includes(playerId)) {
            votedOrder.push(playerId);
        }
        // Добавляем надпись "ЗАГОЛОСОВАН"
        statusElement.innerText = "Заголосован";
        statusElement.style.visibility = "visible";
    } else {
        votedOrder = votedOrder.filter(id => id !== playerId);
        if (statusElement.innerText === "Заголосован") {
            statusElement.innerText = "";
            statusElement.style.visibility = "hidden";
        }
    }

    if (playerClasses.includes('deleted')) {
        // Добавляем надпись "УДАЛЕН"
        statusElement.innerText = "Удален";
        statusElement.style.visibility = "visible";
    } else {
        // Убираем надпись "УДАЛЕН"
        if (statusElement.innerText === "Удален") {
            statusElement.innerText = "";
            statusElement.style.visibility = "hidden";
        }
    }
    updateStatusOrder();
    if (class_list[2] === 'best-move') {
        const bestMove = class_list[3].match(/10|[1-9]/g);
        const playerElement = document.getElementById(playerId);
        const oldBestMoveElement = playerElement.querySelector('.best-move');
        if (oldBestMoveElement) {
            oldBestMoveElement.remove();
        }
        const bestMoveElement = document.createElement('div');
        bestMoveElement.className = 'best-move';
        const bestMoveLabel = document.createElement('div');
        bestMoveLabel.className = 'best-move-label';
        bestMoveLabel.textContent = 'лх';
        bestMoveElement.appendChild(bestMoveLabel);
        bestMove.forEach(num => {
            const numElement = document.createElement('div');
            numElement.className = 'best-move-number';
            numElement.textContent = num; // Убираем надпись "ЛХ"
            bestMoveElement.appendChild(numElement);
        });

        playerElement.appendChild(bestMoveElement);
    }
    if (class_list[2] === 'remove-best-move') {
        const playerElement = document.getElementById(playerId);
        const bestMoveElement = playerElement.querySelector('.best-move');
        if (bestMoveElement) {
            bestMoveElement.remove();
        }
    }
};

function updateStatusOrder() {
    const killedPlayersElement = document.getElementById('killed-players');
    killedPlayersElement.textContent = killedOrder.map(id => id.replace('player_', '')).join(', ');
    const votedPlayersElement = document.getElementById('voted-players');
    votedPlayersElement.textContent = votedOrder.map(id => id.replace('player_', '')).join(', ');
}
function updateStatusCounters() {
    const killedPlayers = document.querySelectorAll('.killed').length;
    const votedPlayers = document.querySelectorAll('.voted').length;
    document.getElementById('killed-players').textContent = killedPlayers;
    document.getElementById('voted-players').textContent = votedPlayers;
}
ps.onmessage = (event) => {
    const [command, elementId] = event.data.split('|');
    if (command === 'highlight') {
        const element = document.getElementById(elementId);
        if (element.classList.contains('highlight')) {
            element.classList.remove('highlight');
            element.classList.remove('speaker');
        } else {
            document.querySelectorAll('.highlight').forEach(el => el.classList.remove('highlight'));
            document.querySelectorAll('.speaker').forEach(el => el.classList.remove('speaker'));
            element.classList.add('highlight');
            element.classList.add('speaker');
        }
    } else {
        const panel_status = event.data.split('|');
        document.getElementsByTagName(panel_status[0])[0].setAttribute('class', panel_status[1]);
    }
};

gi.onmessage = (event) => {
    document.getElementById('game-info').innerText = event.data;
};





