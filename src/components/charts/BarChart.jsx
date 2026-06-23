import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

const BarChart = () => {
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: 'rgba(6, 18, 38, 0.9)',
            borderColor: '#06b6d4',
            textStyle: { color: '#fff' }
        },
        grid: { top: '12%', left: '3%', right: '3%', bottom: '10%', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun'],
            axisLine: { lineStyle: { color: '#1e293b' } },
            axisLabel: { color: '#94a3b8', fontSize: 11 }
        },
        yAxis: {
            type: 'value',
            splitLine: { lineStyle: { color: 'rgba(30, 41, 59, 0.3)', type: 'dashed' } },
            axisLabel: { color: '#94a3b8', fontSize: 11 }
        },
        series: [{
            name: 'Band Aholi',
            type: 'bar',
            barWidth: '35%',
            data: [1420, 2100, 1850, 2900, 2300, 3150],
            itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#06b6d4' },
                    { offset: 1, color: 'rgba(6, 182, 212, 0)' }
                ]),
                borderRadius: [4, 4, 0, 0]
            }
        }]
    };

    return <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />;
};

export default BarChart;