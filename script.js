const hamburg = document.querySelector('.hamburg');
    const dropdown = document.querySelector('.dropdown');
    const cancel = document.querySelector('.cancel');

    hamburg.addEventListener('click', () => {
      dropdown.classList.add('show');
    });

    cancel.addEventListener('click', () => {
      dropdown.classList.remove('show');
    });