// ============================================
// 拼音大師 — 簡易 Hash Router
// ============================================

export type Route = 'home' | 'learn' | 'challenge' | 'decompose' | 'leaderboard';

type RouteHandler = (container: HTMLElement) => void | Promise<void>;

const routes: Map<Route, RouteHandler> = new Map();
let currentRoute: Route = 'home';
let appContainer: HTMLElement | null = null;

/** 註冊路由 */
export function registerRoute(name: Route, handler: RouteHandler): void {
    routes.set(name, handler);
}

/** 導航到指定路由 */
export function navigateTo(route: Route): void {
    currentRoute = route;
    window.location.hash = route === 'home' ? '' : route;
    renderCurrentRoute();
}

/** 取得當前路由 */
export function getCurrentRoute(): Route {
    return currentRoute;
}

/** 渲染當前路由 */
function renderCurrentRoute(): void {
    if (!appContainer) return;
    const handler = routes.get(currentRoute);
    if (handler) {
        const content = appContainer.querySelector('#page-content') as HTMLElement;
        if (content) {
            content.innerHTML = '';
            content.className = 'container animate-fade-in';
            handler(content);
        }
    }
    updateNavLinks();
}

/** 更新導覽列 active 狀態 */
function updateNavLinks(): void {
    document.querySelectorAll('.navbar__link').forEach(el => {
        const route = el.getAttribute('data-route') as Route;
        el.classList.toggle('navbar__link--active', route === currentRoute);
    });
}

/** 初始化 Router */
export function initRouter(container: HTMLElement): void {
    appContainer = container;

    // 解析初始 hash
    const hash = window.location.hash.slice(1) as Route;
    if (hash && routes.has(hash)) {
        currentRoute = hash;
    }

    // 監聽 hash 變化
    window.addEventListener('hashchange', () => {
        const h = window.location.hash.slice(1) as Route;
        if (h && routes.has(h)) {
            currentRoute = h;
        } else {
            currentRoute = 'home';
        }
        renderCurrentRoute();
    });

    renderCurrentRoute();
}
