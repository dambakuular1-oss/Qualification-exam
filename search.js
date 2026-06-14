  const filterBtns = document.querySelectorAll('.filter-btn');
  const regionSections = document.querySelectorAll('.region-section');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const region = btn.dataset.region;

      regionSections.forEach(sec => {
        if (region === 'all' || sec.dataset.region === region) {
          sec.classList.remove('hidden');
        } else {
          sec.classList.add('hidden');
        }
      });
    });
  });