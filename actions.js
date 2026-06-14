 const filterBtns = document.querySelectorAll('.filter-btn');
  const groups = document.querySelectorAll('.cards-group');
  const divider = document.querySelector('.section-divider');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.group;

      groups.forEach(g => {
        g.classList.toggle('hidden', target !== 'all' && g.dataset.group !== target);
      });
      if (divider) divider.style.display = target === 'all' ? '' : 'none';
    });
  });