export function renderProfile(profile, host, options = {}) {
  if (!host) return;
  if (!profile) {
    host.innerHTML = '<p>Няма зареден профил.</p>';
    return;
  }

  const xp = Number(profile.xp) || 0;
  const level = Number(profile.level) || 1;
  const currentLevelXp = (level - 1) * 500;
  const nextLevelXp = level * 500;
  const progress = Math.min(100, Math.max(0, Math.round(((xp - currentLevelXp) / 500) * 100)));

  const achievements = Array.isArray(profile.achievements) ? profile.achievements : [];
  const statCards = Array.isArray(options.cards) ? options.cards : [];
  const extraCards = statCards
    .map((card) => `
      <article class="stat-card">
        <span>${card.label}</span>
        <strong>${card.value}</strong>
      </article>
    `)
    .join('');

  host.innerHTML = `
    <article class="stat-card">
      <span>Потребител</span>
      <strong>${profile.username}</strong>
    </article>
    <article class="stat-card">
      <span>Ниво</span>
      <strong>${level}</strong>
    </article>
    <article class="stat-card">
      <span>XP</span>
      <strong>${xp}</strong>
      <div class="mini-progress"><div style="width:${progress}%"></div></div>
      <small>${currentLevelXp} / ${nextLevelXp}</small>
    </article>
    <article class="stat-card">
      <span>Точки</span>
      <strong>${Number(profile.totalPoints) || 0}</strong>
    </article>
    <article class="stat-card">
      <span>Игри</span>
      <strong>${Number(profile.gamesPlayed) || 0}</strong>
    </article>
    <article class="stat-card">
      <span>Верни отговори</span>
      <strong>${Number(profile.correctAnswers) || 0}</strong>
    </article>
    <article class="stat-card">
      <span>Най-добро комбо</span>
      <strong>${Number(profile.bestCombo) || 0}</strong>
    </article>
    <article class="stat-card achievements-card">
      <span>Постижения</span>
      <strong>${achievements.length ? achievements.join(', ') : 'Няма отключени постижения'}</strong>
    </article>
    ${extraCards}
  `;
}
