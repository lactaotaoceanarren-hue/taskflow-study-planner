(function () {
  const themeToggle = document.getElementById('theme-toggle');
  const rootEl = document.documentElement;

  themeToggle.addEventListener('click', function () {
    const isDark = rootEl.classList.toggle('dark-theme');
    themeToggle.textContent = isDark ? 'Light mode' : 'Dark mode';
    themeToggle.setAttribute('aria-pressed', String(isDark));
  });

  const printBtn = document.getElementById('print-btn');
  printBtn.addEventListener('click', function () {
    window.print();
  });

  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebarCell = document.getElementById('sidebar-cell');

  sidebarToggle.addEventListener('click', function () {
    const isCollapsed = sidebarCell.classList.toggle('is-collapsed');
    sidebarToggle.textContent = isCollapsed ? 'Show menu' : 'Hide menu';
    sidebarToggle.setAttribute('aria-expanded', String(!isCollapsed));
  });

  const taskSearch = document.getElementById('task-search');
  const taskList = document.getElementById('task-list');
  const taskEmpty = document.getElementById('task-empty');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const sortBtn = document.getElementById('sort-tasks');
  const progressBar = document.getElementById('task-progress');
  const progressText = document.getElementById('task-progress-text');

  let activeFilter = 'all';

  function getTaskItems() {
    return Array.from(taskList.querySelectorAll('.task-item'));
  }

  function applyTaskFilters() {
    const query = taskSearch.value.trim().toLowerCase();
    const items = getTaskItems();
    let visibleCount = 0;

    items.forEach(function (item) {
      const checkbox = item.querySelector('.task-checkbox');
      const isCompleted = checkbox.checked;
      const matchesSearch = item.textContent.toLowerCase().includes(query);

      let matchesStatus = true;
      if (activeFilter === 'active') {
        matchesStatus = !isCompleted;
      } else if (activeFilter === 'completed') {
        matchesStatus = isCompleted;
      }

      const isVisible = matchesSearch && matchesStatus;
      item.style.display = isVisible ? '' : 'none';
      if (isVisible) visibleCount++;
    });

    taskEmpty.style.display = visibleCount === 0 ? 'block' : 'none';
  }

  function updateProgress() {
    const items = getTaskItems();
    const total = items.length;
    const completed = items.filter(function (item) {
      const cb = item.querySelector('.task-checkbox');
      item.classList.toggle('is-done', cb.checked);
      return cb.checked;
    }).length;

    progressBar.max = total;
    progressBar.value = completed;
    progressText.textContent = completed + ' of ' + total + ' tasks complete';
    applyTaskFilters();
  }

  taskSearch.addEventListener('input', applyTaskFilters);

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) {
        b.classList.remove('is-active');
      });
      btn.classList.add('is-active');
      activeFilter = btn.getAttribute('data-filter');
      applyTaskFilters();
    });
  });

  sortBtn.addEventListener('click', function () {
    const sortedItems = getTaskItems().sort(function (a, b) {
      const textA = a.querySelector('span').textContent.trim().toLowerCase();
      const textB = b.querySelector('span').textContent.trim().toLowerCase();
      return textA.localeCompare(textB);
    });
    sortedItems.forEach(function (item) {
      taskList.appendChild(item);
    });
  });

  getTaskItems().forEach(function (item) {
    const cb = item.querySelector('.task-checkbox');
    cb.addEventListener('change', updateProgress);
  });

  updateProgress();

  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', function () {
    backToTop.classList.toggle('is-visible', window.scrollY > 220);
  });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();