export type ChartOptions = {
    width?: number;
    height?: number;
};

export function createChart(container: HTMLElement | null, options?: ChartOptions) {
    const el = container || document.createElement('div');
    el.textContent = 'Lightweight chart placeholder';
    return {
        element: el,
        applyOptions: (opts: ChartOptions) => {
            // placeholder: no-op
            Object.assign(options || {}, opts);
        },
        destroy: () => {
            if (el.parentElement) el.parentElement.removeChild(el);
        },
    };
}

export default createChart;
