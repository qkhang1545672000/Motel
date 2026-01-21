// Layouts

import Room from "@/pages/Room";



//Public routes
const publicRoutes = [
    { path: "/room", component: Room },
    // { path: config.routes.following, component: Following },
    // { path: config.routes.profile, component: Profile },
    // { path: config.routes.upload, component: Upload, layout: HeaderOnly },
    // { path: config.routes.search, component: Search, layout: null },
    // { path: config.routes.live, component: Live },
];
const privateRoutes = [];
export { publicRoutes, privateRoutes };
