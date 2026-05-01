// ==================== DADOS DO TORNEIO ====================

let tourData = {
    grupos: [
        { id: 1, name: 'Grupo A' },
        { id: 2, name: 'Grupo B' },
        { id: 3, name: 'Grupo C' },
        { id: 4, name: 'Grupo D' },
        { id: 5, name: 'Grupo E' },
        { id: 6, name: 'Grupo F' },
        { id: 7, name: 'Grupo G' },
        { id: 8, name: 'Grupo H' }
    ],
    seleções: [
        { id: 1, name: 'Brasil', country: 'Brasil', flag: '🇧🇷', grupo: 1 },
        { id: 2, name: 'Argentina', country: 'Argentina', flag: '🇦🇷', grupo: 1 },
        { id: 3, name: 'Uruguai', country: 'Uruguai', flag: '🇺🇾', grupo: 1 },
        { id: 4, name: 'Paraguai', country: 'Paraguai', flag: '🇵🇾', grupo: 1 },
        { id: 5, name: 'França', country: 'França', flag: '🇫🇷', grupo: 2 },
        { id: 6, name: 'Espanha', country: 'Espanha', flag: '🇪🇸', grupo: 2 },
        { id: 7, name: 'Itália', country: 'Itália', flag: '🇮🇹', grupo: 2 },
        { id: 8, name: 'Portugal', country: 'Portugal', flag: '🇵🇹', grupo: 2 },
        { id: 9, name: 'Alemanha', country: 'Alemanha', flag: '🇩🇪', grupo: 3 },
        { id: 10, name: 'Holanda', country: 'Holanda', flag: '🇳🇱', grupo: 3 },
        { id: 11, name: 'Bélgica', country: 'Bélgica', flag: '🇧🇪', grupo: 3 },
        { id: 12, name: 'Suíça', country: 'Suíça', flag: '🇨🇭', grupo: 3 },
        { id: 13, name: 'Inglaterra', country: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', grupo: 4 },
        { id: 14, name: 'Escócia', country: 'Escócia', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', grupo: 4 },
        { id: 15, name: 'País de Gales', country: 'País de Gales', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', grupo: 4 },
        { id: 16, name: 'Irlanda', country: 'Irlanda', flag: '🇮🇪', grupo: 4 },
        { id: 17, name: 'Japão', country: 'Japão', flag: '🇯🇵', grupo: 5 },
        { id: 18, name: 'Coreia do Sul', country: 'Coreia do Sul', flag: '🇰🇷', grupo: 5 },
        { id: 19, name: 'China', country: 'China', flag: '🇨🇳', grupo: 5 },
        { id: 20, name: 'Vietnã', country: 'Vietnã', flag: '🇻🇳', grupo: 5 },
        { id: 21, name: 'México', country: 'México', flag: '🇲🇽', grupo: 6 },
        { id: 22, name: 'Estados Unidos', country: 'Estados Unidos', flag: '🇺🇸', grupo: 6 },
        { id: 23, name: 'Canadá', country: 'Canadá', flag: '🇨🇦', grupo: 6 },
        { id: 24, name: 'Costa Rica', country: 'Costa Rica', flag: '🇨🇷', grupo: 6 },
        { id: 25, name: 'Egito', country: 'Egito', flag: '🇪🇬', grupo: 7 },
        { id: 26, name: 'Marrocos', country: 'Marrocos', flag: '🇲🇦', grupo: 7 },
        { id: 27, name: 'Nigéria', country: 'Nigéria', flag: '🇳🇬', grupo: 7 },
        { id: 28, name: 'Camarões', country: 'Camarões', flag: '🇨🇲', grupo: 7 },
        { id: 29, name: 'Austrália', country: 'Austrália', flag: '🇦🇺', grupo: 8 },
        { id: 30, name: 'Nova Zelândia', country: 'Nova Zelândia', flag: '🇳🇿', grupo: 8 },
        { id: 31, name: 'Tailândia', country: 'Tailândia', flag: '🇹🇭', grupo: 8 },
        { id: 32, name: 'Irã', country: 'Irã', flag: '🇮🇷', grupo: 8 }
    ],
    partidas: [
        { id: 1, homeId: 1, awayId: 2, homeScore: null, awayScore: null, date: '2026-06-01T16:00', status: 'Agendado' },
        { id: 2, homeId: 3, awayId: 4, homeScore: null, awayScore: null, date: '2026-06-02T16:00', status: 'Agendado' },
        { id: 3, homeId: 5, awayId: 6, homeScore: null, awayScore: null, date: '2026-06-03T16:00', status: 'Agendado' },
        { id: 4, homeId: 7, awayId: 8, homeScore: null, awayScore: null, date: '2026-06-04T16:00', status: 'Agendado' },
        { id: 5, homeId: 9, awayId: 10, homeScore: null, awayScore: null, date: '2026-06-05T16:00', status: 'Agendado' },
        { id: 6, homeId: 11, awayId: 12, homeScore: null, awayScore: null, date: '2026-06-06T16:00', status: 'Agendado' },
        { id: 7, homeId: 13, awayId: 14, homeScore: null, awayScore: null, date: '2026-06-07T16:00', status: 'Agendado' },
        { id: 8, homeId: 15, awayId: 16, homeScore: null, awayScore: null, date: '2026-06-08T16:00', status: 'Agendado' },
        { id: 9, homeId: 17, awayId: 18, homeScore: null, awayScore: null, date: '2026-06-09T16:00', status: 'Agendado' },
        { id: 10, homeId: 19, awayId: 20, homeScore: null, awayScore: null, date: '2026-06-10T16:00', status: 'Agendado' },
        { id: 11, homeId: 21, awayId: 22, homeScore: null, awayScore: null, date: '2026-06-11T16:00', status: 'Agendado' },
        { id: 12, homeId: 23, awayId: 24, homeScore: null, awayScore: null, date: '2026-06-12T16:00', status: 'Agendado' }
    ],
    classificação: []
};

// ==================== INICIALIZAÇÃO ====================

document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    renderGrupos();
    renderSeleções();
    renderPartidas();
    renderClassificação();
    updateStats();
    populateAdminSelects();
    loadAdminData();
});

// ==================== CONTAGEM REGRESSIVA ====================

function initCountdown() {
    function updateCountdown() {
        const tournamentStart = new Date('2026-06-01T00:00:00').getTime();
        const now = new Date().getTime();
        const difference = tournamentStart - now;

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((difference / 1000 / 60) % 60);
            const seconds = Math.floor((difference / 1000) % 60);

            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ==================== RENDERIZAÇÃO DE GRUPOS ====================

function renderGrupos() {
    const container = document.getElementById('grupos-container');
    container.innerHTML = '';

    tourData.grupos.forEach(grupo => {
        const teams = tourData.seleções.filter(s => s.grupo === grupo.id);
        const card = document.createElement('div');
        card.className = 'grupo-card';
        card.innerHTML = `
            <div class="grupo-name">${grupo.name}</div>
            <ul class="grupo-teams">
                ${teams.map(team => `
                    <li class="grupo-team">${team.flag} ${team.name}</li>
                `).join('')}
            </ul>
        `;
        container.appendChild(card);
    });
}

// ==================== RENDERIZAÇÃO DE SELEÇÕES ====================

function renderSeleções() {
    const container = document.getElementById('seleções-container');
    container.innerHTML = '';

    tourData.seleções.forEach(seleção => {
        const grupo = tourData.grupos.find(g => g.id === seleção.grupo);
        const card = document.createElement('div');
        card.className = 'seleção-card';
        card.innerHTML = `
            <div class="seleção-flag">${seleção.flag}</div>
            <div class="seleção-name">${seleção.name}</div>
            <div class="seleção-country">${seleção.country}</div>
            <span class="seleção-grupo">${grupo.name}</span>
        `;
        container.appendChild(card);
    });
}

// ==================== RENDERIZAÇÃO DE PARTIDAS ====================

function renderPartidas() {
    const container = document.getElementById('partidas-container');
    container.innerHTML = '';

    tourData.partidas.forEach(partida => {
        const home = tourData.seleções.find(s => s.id === partida.homeId);
        const away = tourData.seleções.find(s => s.id === partida.awayId);
        const date = new Date(partida.date);
        
        const card = document.createElement('div');
        card.className = 'match-card';
        card.innerHTML = `
            <div class="match-date">
                ${date.toLocaleDateString('pt-BR')} às ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div class="match-teams">
                <div class="match-team">
                    <div class="match-team-name">${home.name}</div>
                    <div class="match-team-country">${home.flag}</div>
                </div>
                <div class="match-score">
                    <div class="match-score-value">
                        ${partida.homeScore !== null ? partida.homeScore : '-'} 
                        <span class="match-vs">vs</span> 
                        ${partida.awayScore !== null ? partida.awayScore : '-'}
                    </div>
                </div>
                <div class="match-team">
                    <div class="match-team-name">${away.name}</div>
                    <div class="match-team-country">${away.flag}</div>
                </div>
            </div>
            <div class="match-status">${partida.status}</div>
        `;
        container.appendChild(card);
    });
}

// ==================== RENDERIZAÇÃO DE CLASSIFICAÇÃO ====================

function renderClassificação() {
    const container = document.getElementById('classificacao-container');
    container.innerHTML = '';

    tourData.grupos.forEach(grupo => {
        const teams = tourData.seleções.filter(s => s.grupo === grupo.id);
        
        // Calcular estatísticas
        const stats = teams.map(team => {
            const matches = tourData.partidas.filter(m => 
                (m.homeId === team.id || m.awayId === team.id) && 
                m.homeScore !== null && m.awayScore !== null
            );

            let played = matches.length;
            let won = 0;
            let drawn = 0;
            let lost = 0;
            let goalsFor = 0;
            let goalsAgainst = 0;

            matches.forEach(match => {
                if (match.homeId === team.id) {
                    goalsFor += match.homeScore;
                    goalsAgainst += match.awayScore;
                    if (match.homeScore > match.awayScore) won++;
                    else if (match.homeScore === match.awayScore) drawn++;
                    else lost++;
                } else {
                    goalsFor += match.awayScore;
                    goalsAgainst += match.homeScore;
                    if (match.awayScore > match.homeScore) won++;
                    else if (match.awayScore === match.homeScore) drawn++;
                    else lost++;
                }
            });

            const points = won * 3 + drawn;
            const goalDiff = goalsFor - goalsAgainst;

            return {
                team,
                played,
                won,
                drawn,
                lost,
                goalsFor,
                goalsAgainst,
                goalDiff,
                points
            };
        });

        // Ordenar por pontos e saldo de gols
        stats.sort((a, b) => {
            if (b.points !== a.points) return b.points - a.points;
            return b.goalDiff - a.goalDiff;
        });

        const table = document.createElement('div');
        table.className = 'classificacao-table';
        table.innerHTML = `
            <div class="classificacao-header">${grupo.name}</div>
            <div class="classificacao-body">
                <div class="classificacao-row" style="font-weight: 700; border-bottom: 2px solid #e5e7eb;">
                    <div class="classificacao-pos">#</div>
                    <div>Time</div>
                    <div class="classificacao-stat">J</div>
                    <div class="classificacao-stat">V</div>
                    <div class="classificacao-stat">E</div>
                    <div class="classificacao-stat">D</div>
                    <div class="classificacao-pts">PTS</div>
                </div>
                ${stats.map((stat, index) => `
                    <div class="classificacao-row">
                        <div class="classificacao-pos">${index + 1}</div>
                        <div class="classificacao-team">${stat.team.flag} ${stat.team.name}</div>
                        <div class="classificacao-stat">${stat.played}</div>
                        <div class="classificacao-stat">${stat.won}</div>
                        <div class="classificacao-stat">${stat.drawn}</div>
                        <div class="classificacao-stat">${stat.lost}</div>
                        <div class="classificacao-pts">${stat.points}</div>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(table);
    });
}

// ==================== ATUALIZAR ESTATÍSTICAS ====================

function updateStats() {
    document.getElementById('total-groups').textContent = tourData.grupos.length;
    document.getElementById('total-matches').textContent = tourData.partidas.length;
}

// ==================== PAINEL ADMINISTRATIVO ====================

function toggleAdmin() {
    const panel = document.getElementById('admin-panel');
    panel.classList.toggle('active');
}

function switchTab(tabName) {
    // Remover active de todos os tabs
    document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.admin-tab-content').forEach(content => content.classList.remove('active'));

    // Adicionar active ao tab clicado
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

// ==================== ADMIN - GRUPOS ====================

function addGrupo(e) {
    e.preventDefault();
    const name = document.getElementById('grupo-name').value;

    if (name.trim()) {
        const newGrupo = {
            id: tourData.grupos.length + 1,
            name: name
        };
        tourData.grupos.push(newGrupo);
        document.getElementById('grupo-name').value = '';
        loadAdminData();
        renderGrupos();
        updateStats();
    }
}

function deleteGrupo(id) {
    tourData.grupos = tourData.grupos.filter(g => g.id !== id);
    loadAdminData();
    renderGrupos();
    updateStats();
}

// ==================== ADMIN - SELEÇÕES ====================

function addSeleção(e) {
    e.preventDefault();
    const name = document.getElementById('seleção-name').value;
    const country = document.getElementById('seleção-country').value;
    const grupo = parseInt(document.getElementById('seleção-grupo').value);

    if (name.trim() && country.trim() && grupo) {
        const flags = {
            'Brasil': '🇧🇷', 'Argentina': '🇦🇷', 'Uruguai': '🇺🇾', 'Paraguai': '🇵🇾',
            'França': '🇫🇷', 'Espanha': '🇪🇸', 'Itália': '🇮🇹', 'Portugal': '🇵🇹',
            'Alemanha': '🇩🇪', 'Holanda': '🇳🇱', 'Bélgica': '🇧🇪', 'Suíça': '🇨🇭',
            'Inglaterra': '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'Escócia': '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'País de Gales': '🏴󠁧󠁢󠁷󠁬󠁳󠁿', 'Irlanda': '🇮🇪'
        };

        const newSeleção = {
            id: tourData.seleções.length + 1,
            name: name,
            country: country,
            flag: flags[name] || '🏳️',
            grupo: grupo
        };
        tourData.seleções.push(newSeleção);
        document.getElementById('seleção-name').value = '';
        document.getElementById('seleção-country').value = '';
        document.getElementById('seleção-grupo').value = '';
        loadAdminData();
        renderSeleções();
        populateAdminSelects();
    }
}

function deleteSeleção(id) {
    tourData.seleções = tourData.seleções.filter(s => s.id !== id);
    loadAdminData();
    renderSeleções();
    populateAdminSelects();
}

// ==================== ADMIN - PARTIDAS ====================

function addPartida(e) {
    e.preventDefault();
    const homeId = parseInt(document.getElementById('partida-home').value);
    const awayId = parseInt(document.getElementById('partida-away').value);
    const data = document.getElementById('partida-data').value;

    if (homeId && awayId && data && homeId !== awayId) {
        const newPartida = {
            id: tourData.partidas.length + 1,
            homeId: homeId,
            awayId: awayId,
            homeScore: null,
            awayScore: null,
            date: new Date(data).toISOString(),
            status: 'Agendado'
        };
        tourData.partidas.push(newPartida);
        document.getElementById('partida-home').value = '';
        document.getElementById('partida-away').value = '';
        document.getElementById('partida-data').value = '';
        loadAdminData();
        renderPartidas();
        updateStats();
    }
}

function deletePartida(id) {
    tourData.partidas = tourData.partidas.filter(p => p.id !== id);
    loadAdminData();
    renderPartidas();
    updateStats();
}

function updatePartidaScore(id, homeScore, awayScore) {
    const partida = tourData.partidas.find(p => p.id === id);
    if (partida) {
        partida.homeScore = homeScore;
        partida.awayScore = awayScore;
        partida.status = 'Finalizado';
        renderPartidas();
        renderClassificação();
    }
}

// ==================== CARREGAR DADOS ADMIN ====================

function loadAdminData() {
    // Grupos
    const gruposList = document.getElementById('grupos-list');
    gruposList.innerHTML = tourData.grupos.map(grupo => `
        <div class="admin-item">
            <div class="admin-item-info">
                <div class="admin-item-name">${grupo.name}</div>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-small btn-danger" onclick="deleteGrupo(${grupo.id})">Deletar</button>
            </div>
        </div>
    `).join('');

    // Seleções
    const seleçõesList = document.getElementById('seleções-list');
    seleçõesList.innerHTML = tourData.seleções.map(seleção => `
        <div class="admin-item">
            <div class="admin-item-info">
                <div class="admin-item-name">${seleção.flag} ${seleção.name}</div>
                <div class="admin-item-desc">${seleção.country}</div>
            </div>
            <div class="admin-item-actions">
                <button class="btn btn-small btn-danger" onclick="deleteSeleção(${seleção.id})">Deletar</button>
            </div>
        </div>
    `).join('');

    // Partidas
    const partidasList = document.getElementById('partidas-list');
    partidasList.innerHTML = tourData.partidas.map(partida => {
        const home = tourData.seleções.find(s => s.id === partida.homeId);
        const away = tourData.seleções.find(s => s.id === partida.awayId);
        return `
            <div class="admin-item">
                <div class="admin-item-info">
                    <div class="admin-item-name">${home.name} vs ${away.name}</div>
                    <div class="admin-item-desc">${new Date(partida.date).toLocaleDateString('pt-BR')}</div>
                </div>
                <div class="admin-item-actions">
                    <button class="btn btn-small" onclick="updatePartidaScore(${partida.id}, 1, 0)">1-0</button>
                    <button class="btn btn-small" onclick="deletePartida(${partida.id})">Deletar</button>
                </div>
            </div>
        `;
    }).join('');
}

// ==================== POPULAR SELECTS ADMIN ====================

function populateAdminSelects() {
    // Grupos
    const grupoSelect = document.getElementById('seleção-grupo');
    grupoSelect.innerHTML = '<option value="">Selecione um Grupo</option>' + tourData.grupos.map(grupo => `
        <option value="${grupo.id}">${grupo.name}</option>
    `).join('');

    // Seleções para partidas
    const homeSelect = document.getElementById('partida-home');
    const awaySelect = document.getElementById('partida-away');
    const options = tourData.seleções.map(seleção => `
        <option value="${seleção.id}">${seleção.flag} ${seleção.name}</option>
    `).join('');
    
    homeSelect.innerHTML = '<option value="">Selecione Time da Casa</option>' + options;
    awaySelect.innerHTML = '<option value="">Selecione Time Visitante</option>' + options;
}

// ==================== NAVEGAÇÃO ====================

function scrollTo(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Atualizar nav link ativo ao scrollar
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});
