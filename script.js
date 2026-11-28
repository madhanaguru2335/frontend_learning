// NAV BAR THREE DOT BUTTON
const threeDotBtn = document.querySelector('.three-dot-btn');
const navDropdown = document.getElementById('navDropdown');

threeDotBtn.addEventListener('click', function(e) {
  e.stopPropagation();
  navDropdown.classList.toggle('show');
});

// Veliya click panna menu close aagum
document.addEventListener('click', function() {
  navDropdown.classList.remove('show');
});

const search = document.getElementById('search');
const listItems = document.querySelectorAll('#itemList li');

search.addEventListener('input', function() {
  const filter = search.value.toLowerCase();

  listItems.forEach(item => {
    const text = item.textContent.toLowerCase();
        // Show item if it matches the search text, otherwise hide it
    item.style.display = text.includes(filter) ? '' : 'none';
});
});