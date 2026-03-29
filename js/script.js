let containerA = document.getElementById('circleA');

const filterBtns = document.querySelectorAll('.filter-btn');
const boxes = document.querySelectorAll('.project-box');

let circleA = new ProgressBar.Circle(containerA, {
    color: '#64daf9',
    strokeWidth: 8,
    duration: 1400,
    from: { color: '#aaa' },
    to: { color: '#64daf9' },
    step: function (state, circle) {
        circle.path.setAttribute('stroke', state.color);
        let value = Math.round(circle.value() * 60);
        circle.setText(value);
    }
});

let containerB = document.getElementById('circleB');

let circleB = new ProgressBar.Circle(containerB, {
    color: '#64daf9',
    strokeWidth: 8,
    duration: 1600,
    from: { color: '#aaa' },
    to: { color: '#64daf9' },
    step: function (state, circle) {
        circle.path.setAttribute('stroke', state.color);
        let value = Math.round(circle.value() * 254);
        circle.setText(value);
    }
});

let containerC = document.getElementById('circleC');

let circleC = new ProgressBar.Circle(containerC, {
    color: '#64daf9',
    strokeWidth: 8,
    duration: 1800,
    from: { color: '#aaa' },
    to: { color: '#64daf9' },
    step: function (state, circle) {
        circle.path.setAttribute('stroke', state.color);
        let value = Math.round(circle.value() * 100);
        circle.setText(value);
    }
}); 

let containerD = document.getElementById('circleD');    

let circleD = new ProgressBar.Circle(containerD, {
    color: '#64daf9',
    strokeWidth: 8,
    duration: 2000,
    from: { color: '#aaa' },
    to: { color: '#64daf9' },
    step: function (state, circle) {
        circle.path.setAttribute('stroke', state.color);
        let value = Math.round(circle.value() * 100);
        circle.setText(value);
    }   
});

// iniciar o loading dos círculos quando o usuário chegar no elemento
let dataArea = document.getElementById('data-area');
let stop = false;

let observer = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting && !stop) {
        circleA.animate(1.0);
        circleB.animate(1.0);
        circleC.animate(1.0);
        circleD.animate(1.0);
        stop = true;
    }
}, {
    threshold: 0.3
});

observer.observe(dataArea);

// filtro do portfólio

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {

    const type = btn.dataset.filter;

    // botão ativo
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // filtrar
    boxes.forEach(box => {
      if (type === 'all' || box.classList.contains(type)) {
        box.style.display = 'block';
        box.style.opacity = '1';
      } else {
        box.style.display = 'none';
      }
    });

  });
});