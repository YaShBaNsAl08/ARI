function improveText() {
      const input = document.getElementById('input').value.trim();
      const output = document.getElementById('output');

      if (!input) {
        output.textContent = 'Please enter some text.';
        return;
      }

      // Mock AI improvement
      const improved = input
        .replace(/^worked on/i, 'Developed')
        .replace(/^made/i, 'Designed and implemented')
        .replace(/^did/i, 'Executed')
        + ' with a focus on performance, scalability, and user experience.';

      output.textContent = improved;
    }