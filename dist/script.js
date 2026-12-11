// Native details and anchor links keep the complete argument usable without JavaScript.
document.querySelectorAll('.trace-list > details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (detail.open) document.querySelectorAll('.trace-list > details').forEach(other => {
      if (other !== detail) other.open = false;
    });
  });
});
