import Highlight from './Highlight.vue';
import Panel from './Panel.vue';
import Preview from './Preview.vue';

const PreviewComponent = Object.assign(Preview, {
    Preview,
    Panel,
    Highlight,
});

export default PreviewComponent;
