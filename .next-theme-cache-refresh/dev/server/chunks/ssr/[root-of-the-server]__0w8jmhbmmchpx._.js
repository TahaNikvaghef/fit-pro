module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/src/components/motion-enhancer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MotionEnhancer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
const revealSelector = [
    "main > .section",
    ".user-section",
    ".user-account-card",
    ".user-metrics > .user-metric",
    ".admin-metrics > .admin-metric",
    ".admin-section-heading",
    ".admin-table-wrap",
    ".admin-package-list",
    ".shop-grid > .shop-card",
    ".payment-details-grid > .payment-detail-card",
    ".checkout-form > section",
    ".support-callout",
    ".support-login-prompt",
    ".support-card"
].join(",");
function MotionEnhancer() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const header = document.querySelector(".site-header");
        const revealTimers = new Map();
        let scrollFrame = 0;
        const reveal = (element)=>{
            element.dataset.motionReveal = "visible";
            const timer = revealTimers.get(element);
            if (timer !== undefined) {
                window.clearTimeout(timer);
                revealTimers.delete(element);
            }
        };
        const updateHeader = ()=>{
            if (scrollFrame) return;
            scrollFrame = window.requestAnimationFrame(()=>{
                header?.toggleAttribute("data-scrolled", window.scrollY > 8);
                scrollFrame = 0;
            });
        };
        updateHeader();
        window.addEventListener("scroll", updateHeader, {
            passive: true
        });
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
            return ()=>{
                window.removeEventListener("scroll", updateHeader);
                if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
            };
        }
        const observer = new IntersectionObserver((entries)=>{
            for (const entry of entries){
                if (!entry.isIntersecting) continue;
                reveal(entry.target);
                observer.unobserve(entry.target);
            }
        }, {
            threshold: 0.08,
            rootMargin: "0px 0px -32px 0px"
        });
        const observeWithin = (root)=>{
            if (root instanceof Element && root.matches(revealSelector)) observe(root);
            root.querySelectorAll(revealSelector).forEach(observe);
        };
        const observe = (element)=>{
            if (element.dataset.motionReveal === "visible") return;
            const existingTimer = revealTimers.get(element);
            if (existingTimer !== undefined) window.clearTimeout(existingTimer);
            element.dataset.motionReveal = "pending";
            observer.observe(element);
            revealTimers.set(element, window.setTimeout(()=>reveal(element), 1200));
        };
        document.documentElement.dataset.motionReady = "true";
        observeWithin(document);
        const mutations = new MutationObserver((records)=>{
            for (const record of records){
                record.addedNodes.forEach((node)=>{
                    if (node instanceof Element) observeWithin(node);
                });
            }
        });
        mutations.observe(document.body, {
            childList: true,
            subtree: true
        });
        return ()=>{
            window.removeEventListener("scroll", updateHeader);
            if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
            mutations.disconnect();
            observer.disconnect();
            revealTimers.forEach((timer)=>window.clearTimeout(timer));
            revealTimers.clear();
            delete document.documentElement.dataset.motionReady;
        };
    }, []);
    return null;
}
}),
"[project]/src/components/site-analytics.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SiteAnalytics
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function SiteAnalytics() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api/")) return;
        void fetch("/api/analytics/visit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                path: pathname
            }),
            keepalive: true
        }).catch(()=>{});
    }, [
        pathname
    ]);
    return null;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0w8jmhbmmchpx._.js.map