
const toggleBtn = document.getElementById('toggle-btn');
const sidebar = document.getElementById('sidebar');
const content = document.querySelector('.content');

// Toggle the sidebar open/close when button is clicked
toggleBtn.addEventListener('click', function(event) {
  sidebar.classList.toggle('open'); 
  event.stopPropagation(); 
});

// Close the sidebar when clicking anywhere outside the sidebar
document.addEventListener('click', function(event) {
  if (!sidebar.contains(event.target) && !toggleBtn.contains(event.target)) {
    sidebar.classList.remove('open'); 
  }
});
