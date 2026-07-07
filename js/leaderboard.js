export function renderLeaderboard(listHost, ownRankHost, entries, ownRank) {
  if (!listHost) return;

  if (!entries || !entries.length) {
    listHost.innerHTML = '<p class="leaderboard-empty">Все още няма играчи в класацията.</p>';
  } else {
    listHost.innerHTML = entries
      .map(
        (entry, index) => `
          <article class="leaderboard-row">
            <div class="leaderboard-rank">#${index + 1}</div>
            <div class="leaderboard-player">
              <strong>${entry.username}</strong>
              <span>Ниво ${entry.level || 1}</span>
            </div>
            <div class="leaderboard-points">${entry.totalPoints || 0} т.</div>
            <div class="leaderboard-meta">Верни: ${entry.correctAnswers || 0} · Комбо: ${entry.bestCombo || 0}</div>
          </article>
        `
      )
      .join('');
  }

  if (ownRankHost) {
    ownRankHost.textContent = ownRank ? `Твоята позиция: #${ownRank}` : 'Твоята позиция: още няма класиране';
  }
}
