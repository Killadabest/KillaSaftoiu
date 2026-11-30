const DISCORD_ID = '1337842559174836329';
const DISCORD_INVITE = 'https://discord.gg/jDZEyVz8AY';
const PROXY_URL = `https://api.lanyard.rest/v1/users/${DISCORD_ID}`;

document.getElementById('display-name').textContent = '! Killa';
document.getElementById('username').textContent = '@.playfabauth.';
document.getElementById('avatar').src = 'https://cdn.discordapp.com/attachments/1576999950019989514/1577000122166808606/961659326699847521.png?ex=6b0ef750&is=6b0da5d0&hm=d40fc031356d3a573db375754d0c3c68807eec11fc14e7070de0b83685c20dcf&';

function initDiscordModal() {
  const modal = document.getElementById('discord-modal');
  const row = document.getElementById('discord-row');
  const btnOpen = document.getElementById('btn-open-discord');
  const btnCopy = document.getElementById('btn-copy-discord');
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

function initCursorTrail() {
  const trail = document.createElement('div');
  trail.id = 'cursor-trail-glow';
  trail.style.cssText = 'position:fixed;top:0;left:0;width:220px;height:220px;border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(108,99,255,0.22) 0%,rgba(167,139,250,0.08) 45%,transparent 70%);transition:width 0.15s ease,height 0.15s ease,opacity 0.2s ease;opacity:0;';
  document.body.appendChild(trail);

  let targetX = -200;
  let targetY = -200;
  let curX = -200;
  let curY = -200;
  let lastSparkTime = 0;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    trail.style.opacity = '1';

    const now = performance.now();
    if (now - lastSparkTime > 28) {
      lastSparkTime = now;
      spawnSpark(e.clientX, e.clientY);
    }
  });

  document.addEventListener('mouseleave', () => {
    trail.style.opacity = '0';
  });

  window.addEventListener('mousedown', () => {
    trail.style.width = '280px';
    trail.style.height = '280px';
    for (let i = 0; i < 8; i++) {
      spawnSpark(targetX, targetY, true);
    }
  });

  window.addEventListener('mouseup', () => {
    trail.style.width = '220px';
    trail.style.height = '220px';
  });

  function spawnSpark(x, y, burst = false) {
    const dot = document.createElement('span');
    const size = burst ? (Math.random() * 5 + 4) : (Math.random() * 4 + 2);
    const angle = Math.random() * Math.PI * 2;
    const speed = burst ? (Math.random() * 36 + 18) : (Math.random() * 14 + 4);
    const dx = Math.cos(angle) * speed;
    const dy = Math.sin(angle) * speed + 10;
    const colors = ['#a78bfa', '#6c63ff', '#3ddc97', '#fb923c'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    dot.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${size}px;height:${size}px;border-radius:50%;background:${color};box-shadow:0 0 8px ${color};pointer-events:none;z-index:9997;transform:translate(-50%,-50%);transition:transform 0.55s cubic-bezier(0.16,1,0.3,1),opacity 0.55s ease;opacity:0.95;`;
    document.body.appendChild(dot);

    requestAnimationFrame(() => {
      dot.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2)`;
      dot.style.opacity = '0';
    });

    setTimeout(() => {
      dot.remove();
    }, 580);
  }

  function animate() {
    curX += (targetX - curX) * 0.16;
    curY += (targetY - curY) * 0.16;
    trail.style.left = `${curX}px`;
    trail.style.top = `${curY}px`;
    requestAnimationFrame(animate);
  }

  animate();
}

document.addEventListener('DOMContentLoaded', () => {
  initDiscordModal();
  initCopyButtons();
  initSectionToggles();
  initCursorTrail();
});
