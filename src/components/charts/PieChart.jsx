import ReactECharts from 'echarts-for-react';

const PieChart = () => {
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(6, 18, 38, 0.9)',
            borderColor: '#10b981',
            textStyle: { color: '#fff' }
        },
        legend: {
            orient: 'horizontal',
            bottom: '0',
            textStyle: { color: '#94a3b8', fontSize: 10 },
            itemWidth: 8,
            itemHeight: 8
        },
        series: [{
            name: 'Infratuzilma',
            type: 'pie',
            radius: ['50%', '70%'],
            center: ['50%', '42%'],
            label: { show: false },
            data: [
                { value: 40, name: 'Yo\'llar', itemStyle: { color: '#06b6d4' } },
                { value: 25, name: 'Elektr', itemStyle: { color: '#10b981' } },
                { value: 20, name: 'Suv ta\'minoti', itemStyle: { color: '#f59e0b' } },
                { value: 15, name: 'Aloqa', itemStyle: { color: '#ec4899' } }
            ]
        }]
    };

    return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />;
};

export default PieChart;