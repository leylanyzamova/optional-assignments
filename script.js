
const ctx = document.getElementById('myChart').getContext('2d');


function generateInitialData() {
    return Array.from({ length: 20 }, () => Math.random() * 100);
}


const chart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: Array.from({ length: 20 }, (_, i) => i + 1),
        datasets: [
            {
                label: 'Series 1',
                data: generateInitialData(),
                borderColor: 'rgba(255, 99, 132, 1)',
                backgroundColor: 'rgba(255, 99, 132, 0.2)',
                tension: 0,
                fill: false
            },
            {
                label: 'Series 2',
                data: generateInitialData(),
                borderColor: 'rgba(54, 162, 235, 1)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                tension: 0,
                fill: false
            },
            {
                label: 'Series 3',
                data: generateInitialData(),
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                tension: 0,
                fill: false
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            tooltip: {
                mode: 'index',
                intersect: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    display: true
                }
            }
        }
    }
});


let animationId;
let isPaused = false;


function startAnimation() {
    animationId = setInterval(updateChart, 1000);
}


function updateChart() {
    if (!isPaused) {
        const minValue = parseFloat(document.getElementById('min-value').value);
        const maxValue = parseFloat(document.getElementById('max-value').value);

        chart.data.datasets.forEach(dataset => {
            dataset.data.shift();
            dataset.data.push(Math.random() * (maxValue - minValue) + minValue);
        });
        chart.update();
        updateStats();
    }
}


function updateStats() {
    const dataset = chart.data.datasets[0];
    const currentValue = dataset.data[dataset.data.length - 1];
    const maxValue = Math.max(...dataset.data);
    const minValue = Math.min(...dataset.data);
    const averageValue = dataset.data.reduce((a, b) => a + b, 0) / dataset.data.length;
    const trend = dataset.data[dataset.data.length - 1] > dataset.data[dataset.data.length - 2] ? 'Rising' : 'Falling';

    document.getElementById('current-value').textContent = currentValue.toFixed(2);
    document.getElementById('max-value-display').textContent = maxValue.toFixed(2);
    document.getElementById('min-value-display').textContent = minValue.toFixed(2);
    document.getElementById('average-value').textContent = averageValue.toFixed(2);
    document.getElementById('trend').textContent = trend;
}


document.getElementById('start-pause').addEventListener('click', function() {
    isPaused = !isPaused;
    this.textContent = isPaused ? 'Resume' : 'Pause';
});

document.getElementById('speed-slider').addEventListener('input', function() {
    if (animationId) {
        clearInterval(animationId);
        animationId = setInterval(updateChart, this.value);
    }
});

document.getElementById('grid-checkbox').addEventListener('change', function() {
    chart.options.scales.y.grid.display = this.checked;
    chart.update();
});

document.getElementById('smooth-checkbox').addEventListener('change', function() {
    chart.data.datasets.forEach(dataset => {
        dataset.tension = this.checked ? 0.4 : 0;
    });
    chart.update();
});

document.getElementById('reset-chart').addEventListener('click', function() {
    chart.data.datasets.forEach(dataset => {
        dataset.data = generateInitialData();
    });
    chart.update();
    updateStats();
});

document.querySelectorAll('.chart-type-btn').forEach(button => {
    button.addEventListener('click', function() {
        const chartType = this.getAttribute('data-type');
        chart.config.type = chartType;
        if (chartType === 'area') {
            chart.data.datasets.forEach(dataset => {
                dataset.fill = true;
            });
        } else {
            chart.data.datasets.forEach(dataset => {
                dataset.fill = false;
            });
        }
        chart.update();
    });
});

document.querySelectorAll('.theme-btn').forEach(button => {
    button.addEventListener('click', function() {
        const theme = this.getAttribute('data-theme');
        switch (theme) {
            case 'light':
                chart.options.scales.y.grid.color = 'rgba(0, 0, 0, 0.1)';
                chart.options.plugins.legend.labels.color = 'black';
                document.body.style.backgroundColor = '#f8f9fa';
                document.querySelector('.container').style.backgroundColor = 'white';
                document.querySelector('.container').style.color = 'black';
                break;
            case 'dark':
                chart.options.scales.y.grid.color = 'rgba(255, 255, 255, 0.1)';
                chart.options.plugins.legend.labels.color = 'white';
                document.body.style.backgroundColor = '#343a40';
                document.querySelector('.container').style.backgroundColor = '#495057';
                document.querySelector('.container').style.color = 'white';
                break;
            case 'high-contrast':
                chart.options.scales.y.grid.color = 'rgba(0, 0, 0, 0.3)';
                chart.options.plugins.legend.labels.color = 'black';
                document.body.style.backgroundColor = 'white';
                document.querySelector('.container').style.backgroundColor = 'white';
                document.querySelector('.container').style.color = 'black';
                document.querySelector('.container').style.border = '2px solid black';
                break;
        }
        chart.update();
    });
});

document.getElementById('export-chart').addEventListener('click', function() {
    const link = document.createElement('a');
    link.download = 'chart.png';
    link.href = chart.toBase64Image();
    link.click();
});


startAnimation();
updateStats();
