import createChart from './index';

// expose a simple global factory for standalone builds
declare global {
    interface Window { LightweightCharts?: any }
}

window.LightweightCharts = {
    createChart,
};

export default window.LightweightCharts;
