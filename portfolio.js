(function () {
      var buttons = Array.prototype.slice.call(document.querySelectorAll('.filter'));
      var cards = Array.prototype.slice.call(document.querySelectorAll('.work-card'));
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!reduceMotion) {
        var heroTitle = document.getElementById('hero-title');
        if (heroTitle) {
          var titleText = heroTitle.textContent;
          var visualTitle = document.createElement('span');
          var letterIndex = 0;

          function addLetters(text, isAccent) {
            text.split(/(\s+)/).forEach(function (token) {
              if (/^\s+$/.test(token)) {
                visualTitle.appendChild(document.createTextNode(token));
                return;
              }
              if (!token) return;

              var word = document.createElement('span');
              word.className = 'hero-title-word';
              if (isAccent) word.classList.add('accent-word');

              Array.from(token).forEach(function (character) {
                var letter = document.createElement('span');
                var angle = ((letterIndex * 137.5) + 24) * Math.PI / 180;
                var distance = 3.4 + ((letterIndex * 7) % 9) * 0.48;
                var scatterX = Math.cos(angle) * distance;
                var scatterY = Math.sin(angle) * distance * 0.78;
                var turn = ((letterIndex * 47) % 150) - 75;
                var delay = 45 + ((letterIndex * 83) % 360);
                var overshootX = ((letterIndex % 3) - 1) * 0.11;
                var overshootY = ((letterIndex % 4) - 1.5) * 0.045;

                letter.className = 'hero-letter';
                letter.textContent = character;
                letter.style.setProperty('--scatter-x', scatterX.toFixed(2) + 'em');
                letter.style.setProperty('--scatter-y', scatterY.toFixed(2) + 'em');
                letter.style.setProperty('--scatter-r', turn + 'deg');
                letter.style.setProperty('--scatter-s', (0.38 + (letterIndex % 4) * 0.1).toFixed(2));
                letter.style.setProperty('--letter-delay', delay + 'ms');
                letter.style.setProperty('--overshoot-x', overshootX.toFixed(2) + 'em');
                letter.style.setProperty('--overshoot-y', overshootY.toFixed(3) + 'em');
                letter.style.setProperty('--overshoot-r', (((letterIndex % 5) - 2) * 2.5).toFixed(1) + 'deg');
                word.appendChild(letter);
                letterIndex += 1;
              });

              visualTitle.appendChild(word);
            });
          }

          Array.prototype.slice.call(heroTitle.childNodes).forEach(function (node) {
            if (node.nodeType === 3) {
              addLetters(node.textContent, false);
            } else {
              addLetters(node.textContent, true);
            }
          });

          visualTitle.setAttribute('aria-hidden', 'true');
          heroTitle.setAttribute('aria-label', titleText);
          heroTitle.textContent = '';
          heroTitle.appendChild(visualTitle);
        }

        document.documentElement.classList.add('motion-ready');

        var revealItems = Array.prototype.slice.call(document.querySelectorAll('.about-lead'));
        revealItems.forEach(function (item) { item.classList.add('reveal-target'); });

        if ('IntersectionObserver' in window) {
          var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
              }
            });
          }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
          revealItems.forEach(function (item) { revealObserver.observe(item); });
        } else {
          revealItems.forEach(function (item) { item.classList.add('is-visible'); });
        }
      }

      buttons.forEach(function (button) {
        button.addEventListener('click', function () {
          var selected = button.getAttribute('data-filter');
          buttons.forEach(function (item) {
            var active = item === button;
            item.classList.toggle('active', active);
            item.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          cards.forEach(function (card) {
            var categories = card.getAttribute('data-category').split(' ');
            var shouldHide = selected !== 'all' && categories.indexOf(selected) === -1;
            card.classList.toggle('is-hidden', shouldHide);
            card.classList.remove('filter-enter');
            if (!shouldHide && !reduceMotion) {
              card.classList.add('is-visible');
              void card.offsetWidth;
              card.classList.add('filter-enter');
            }
          });
        });
      });
    })();
