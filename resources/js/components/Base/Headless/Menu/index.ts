import Button from './Button.vue';
import Divider from './Divider.vue';
import Footer from './Footer.vue';
import Header from './Header.vue';
import Item from './Item.vue';
import Items from './Items.vue';
import Menu from './Menu.vue';

const TabComponent = Object.assign(Menu, {
    Button,
    Items,
    Item,
    Divider,
    Header,
    Footer,
});

export default TabComponent;
