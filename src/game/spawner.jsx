import { GAME_CONFIG } from './constants';

const TRASH_APPS = [
    { name: 'Bing', img: '/apps/bing.png' },
    { name: 'Copilot', img: '/apps/copilot.png' },
    { name: 'Cortana', img: '/apps/cortana.png' },
    { name: 'Feedback Hub', img: '/apps/feedback.png' },
    { name: 'News', img: '/apps/news.png' },
    { name: 'Phone Link', img: '/apps/phone-link.png' },
    { name: 'Xbox Game Bar', img: '/apps/xbox.png' }
];

const ALLOWED_APPS = [
    { name: 'Creative Cloud', img: '/apps/creativecloud.png' },
    { name: 'File Explorer', img: '/apps/explorer.png' },
    { name: 'Figma', img: '/apps/figma.png' },
    { name: 'Google Meet', img: '/apps/gmeet.png' },
    { name: 'Google Drive', img: '/apps/grive.png' },
    { name: 'Microsoft Store', img: '/apps/msstore.png' },
    { name: 'Notepad', img: '/apps/notepad.png' },
    { name: 'Office', img: '/apps/office.png' },
    { name: 'MS Paint', img: '/apps/paint.png' },
    { name: 'Photoshop', img: '/apps/photoshop.png' },
    { name: 'PowerPoint', img: '/apps/powerpoint.png' },
    { name: 'VS Code', img: '/apps/vscode.png' },
    { name: 'Word', img: '/apps/word.png' }
];

export const generateWave = (windowWidth, speedMultiplier) => {
    const minLaneWidth = GAME_CONFIG.appSize * 1.5;
    const calculatedLanes = Math.floor(windowWidth / minLaneWidth);
    const totalLanes = Math.min(Math.max(3, calculatedLanes), GAME_CONFIG.maxLanes);
    const laneWidth = windowWidth / totalLanes;

    const items = [];
    const waveType = Math.random();
    const speed = GAME_CONFIG.baseSpeed * speedMultiplier;

    const getLaneX = (laneIndex) => {
        return (laneIndex * laneWidth) + (laneWidth / 2);
    };

    if (waveType < 0.4) {
        const lane = Math.floor(Math.random() * totalLanes);
        items.push(createItem('trash', getLaneX(lane), speed));
    } else if (waveType < 0.7) {
        let tLane = Math.floor(Math.random() * totalLanes);
        let aLane;

        do {
            aLane = Math.floor(Math.random() * totalLanes);
        } while (Math.abs(tLane - aLane) < 1 && totalLanes > 2);

        items.push(createItem('trash', getLaneX(tLane), speed));
        items.push(createItem('allowed', getLaneX(aLane), speed));
    } else if (waveType < 0.9) {
        const lane = Math.floor(Math.random() * totalLanes);
        items.push(createItem('allowed', getLaneX(lane), speed));
    } else {
        let aLane1 = Math.floor(Math.random() * totalLanes);
        let aLane2 = (aLane1 + 2) % totalLanes;
        items.push(createItem('allowed', getLaneX(aLane1), speed));
        items.push(createItem('allowed', getLaneX(aLane2), speed));
    }

    return items;
};

const createItem = (type, x, baseSpeed) => {
    const appPool = type === 'trash' ? TRASH_APPS : ALLOWED_APPS;
    const randomApp = appPool[Math.floor(Math.random() * appPool.length)];

    return {
        id: Math.random().toString(36).substring(2, 11),
        type,
        x,
        y: -GAME_CONFIG.appSize,
        speed: baseSpeed + (Math.random() * 0.5),
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 4,
        img: randomApp.img,
        appName: randomApp.name
    };
};