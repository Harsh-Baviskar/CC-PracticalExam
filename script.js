const q = [
    { q: "Capital of France?", o: ["London", "Paris", "Berlin", "Madrid"], a: 1 },
    { q: "Red Planet?", o: ["Venus", "Mars", "Jupiter", "Saturn"], a: 1 },
    { q: "Mona Lisa by?", o: ["Van Gogh", "Leonardo", "Picasso", "Michelangelo"], a: 1 },
    { q: "Largest Ocean?", o: ["Atlantic", "Indian", "Arctic", "Pacific"], a: 3 },
    { q: "Titanic sank?", o: ["1912", "1920", "1905", "1915"], a: 0 },
    { q: "Gold symbol?", o: ["Go", "Gd", "Au", "Ag"], a: 2 },
    { q: "Kangaroo from?", o: ["Africa", "Australia", "Brazil", "India"], a: 1 },
    { q: "Smallest prime?", o: ["0", "1", "2", "3"], a: 2 },
    { q: "Continents?", o: ["5", "6", "7", "8"], a: 2 },
    { q: "Fastest animal?", o: ["Lion", "Cheetah", "Gazelle", "Dog"], a: 1 }
];

let i = 0, s = 0, a = [];

function start() {
    i = 0; s = 0; a = new Array(q.length).fill(-1);
    document.getElementById('start').classList.add('d-none');
    document.getElementById('results').classList.add('d-none');
    document.getElementById('quiz').classList.remove('d-none');
    load();
}

function load() {
    const cur = q[i];
    document.getElementById('q').innerHTML = cur.q;
    document.getElementById('qNum').innerHTML = i + 1;
    document.getElementById('total').innerHTML = q.length;
    document.getElementById('prog').style.width = ((i + 1) / q.length * 100) + '%';
    
    const opts = document.getElementById('opts');
    opts.innerHTML = '';
    cur.o.forEach((o, idx) => {
        const btn = document.createElement('button');
        btn.className = 'btn ' + (a[i] === idx ? 'btn-primary' : 'btn-outline-primary');
        btn.innerHTML = o;
        btn.onclick = () => {
            if (a[i] !== idx && idx === cur.a) s++;
            else if (a[i] === cur.a && idx !== cur.a) s--;
            a[i] = idx;
            load();
        };
        opts.appendChild(btn);
    });
    
    document.getElementById('prevBtn').disabled = i === 0;
    document.getElementById('nextBtn').innerHTML = i === q.length - 1 ? 'Finish' : 'Next →';
}

function next() {
    if (i < q.length - 1) { i++; load(); }
    else {
        document.getElementById('quiz').classList.add('d-none');
        document.getElementById('results').classList.remove('d-none');
        document.getElementById('score').innerHTML = s;
        document.getElementById('msg').innerHTML = s >= 8 ? ' Excellent!' : s >= 6 ? ' Good!' : ' Keep practicing!';
    }
}

function prev() {
    if (i > 0) { i--; load(); }
}