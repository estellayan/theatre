document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('revenueChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['门票收入 (B2C)', '产品植入 (B2B)', '政府研学 (B2G)', '配套零售'],
            datasets: [{
                data: [40, 30, 20, 10],
                backgroundColor: [
                    'rgba(212, 175, 55, 0.8)',
                    'rgba(0, 243, 255, 0.8)',
                    'rgba(255, 255, 255, 0.6)',
                    'rgba(139, 0, 0, 0.8)'
                ],
                borderColor: 'rgba(0,0,0,1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: 'rgba(255,255,255,0.7)',
                        font: { size: 10, family: 'Noto Sans SC' }
                    }
                }
            },
            cutout: '70%'
        }
    });
});
