const DISCORD_ID       = '1337842559174836329';
const DISCORD_INVITE   = 'https://discord.gg/jDZEyVz8AY';
const PROXY_URL        = `https://api.lanyard.rest/v1/users/${DISCORD_ID}`;

const CUSTOM_PROFILE = {
  displayName: '! Killa',
  username: '@.playfabauth.',
  avatar: 'https://cdn.discordapp.com/attachments/1576999950019989514/1577000122166808606/961659326699847521.png?ex=6b0ef750&is=6b0da5d0&hm=d40fc031356d3a573db375754d0c3c68807eec11fc14e7070de0b83685c20dcf&'
};

async function fetchDiscordProfile() {
  document.getElementById('display-name').textContent = CUSTOM_PROFILE.displayName;
  document.getElementById('username').textContent = CUSTOM_PROFILE.username;
  document.getElementById('avatar').src = CUSTOM_PROFILE.avatar;

  try {
    const res  = await fetch(PROXY_URL);
    const json = await res.json();

    if (!json.success) throw new Error('Lanyard failed');

    const status = json.data.discord_status;
    const dot = document.querySelector('.status-dot');
    const statusTxt = document.querySelector('.status-text');

    dot.className = 'status-dot';
    dot.style.background = '';
    if (status === 'online') {
      dot.classList.add('online');
      statusTxt.textContent = 'online';
    } else if (status === 'idle') {
      dot.style.background = '#faa81a';
      statusTxt.textContent = 'idle';
    } else if (status === 'dnd') {
      dot.style.background = '#ed4245';
      statusTxt.textContent = 'do not disturb';
    } else {
      dot.classList.add('offline');
      statusTxt.textContent = 'offline';
    }

  } catch (err) {
    console.warn('[Killa] Discord status fetch failed:', err);
  }
}

const GITHUB_USER = 'Killadabest';

async function fetchGitHubProfile() {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}`);
    if (!res.ok) throw new Error('GitHub fetch failed');
    const data = await res.json();

    const reposEl = document.getElementById('stat-repos');
    const followersEl = document.getElementById('stat-followers');
    const followingEl = document.getElementById('stat-following');

    if (reposEl && typeof data.public_repos === 'number') {
      reposEl.textContent = data.public_repos;
    }
    if (followersEl && typeof data.followers === 'number') {
      followersEl.textContent = data.followers;
    }
    if (followingEl && typeof data.following === 'number') {
      followingEl.textContent = data.following;
    }
  } catch (err) {
    console.warn('[Killa] GitHub fetch failed:', err);
  }
}

function initDiscordModal() {
  const modal    = document.getElementById('discord-modal');
  const row      = document.getElementById('discord-row');
  const btnOpen  = document.getElementById('btn-open-discord');
  const btnCopy  = document.getElementById('btn-copy-discord');
  const btnClose = document.getElementById('btn-close-modal');

  function openModal() {
    modal.classList.add('active');
  }

  function closeModal() {
    modal.classList.remove('active');
  }

  row.addEventListener('click', openModal);

  btnOpen.addEventListener('click', () => {
    window.open(DISCORD_INVITE, '_blank');
    closeModal();
  });

  btnCopy.addEventListener('click', () => {
    navigator.clipboard.writeText(DISCORD_INVITE).then(() => {
      showToast('Discord link copied!');
      closeModal();
    });
  });

  btnClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.copy;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'copied!';
        btn.classList.add('copied');
        showToast('Copied to clipboard');
        setTimeout(() => {
          btn.textContent = 'copy';
          btn.classList.remove('copied');
        }, 1800);
      });
    });
  });
}

function showToast(msg = 'Copied!') {
  const toast = document.getElementById('copy-toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2000);
}

function initSectionToggles() {
  document.querySelectorAll('.section-header').forEach(header => {
    const toggle = header.querySelector('.section-toggle');
    if (!toggle) return;

    const body = header.nextElementSibling;
    body.style.display = 'none';
    toggle.style.transform = 'rotate(-90deg)';

    header.addEventListener('click', () => {
      const collapsed = body.style.display === 'none';
      body.style.display = collapsed ? '' : 'none';
      toggle.style.transform = collapsed ? 'rotate(0deg)' : 'rotate(-90deg)';
      toggle.style.transition = '0.2s ease';
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  fetchDiscordProfile();
  fetchGitHubProfile();
  initDiscordModal();
  initCopyButtons();
  initSectionToggles();
});
