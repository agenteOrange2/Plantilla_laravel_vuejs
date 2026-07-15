import Bar from './Bar.vue';
import Progress from './Progress.vue';

const ProgressComponent = Object.assign(Progress, {
    Bar,
});

export default ProgressComponent;
