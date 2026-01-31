// Layouts

import Overview from "@/pages/Overview";
import Room from "@/pages/Room";
import Tenant from "@/pages/Tenant";



//Public routes
const publicRoutes = [
    { path: "/room", component: Room }, 
    { path: "/", component: Overview }, 
     { path: "/tenant", component: Tenant }
    // { path: config.routes.following, component: Following },
    // { path: config.routes.profile, component: Profile },
    // { path: config.routes.upload, component: Upload, layout: HeaderOnly },
    // { path: config.routes.search, component: Search, layout: null },
    // { path: config.routes.live, component: Live },
];
const privateRoutes = [];
export { publicRoutes, privateRoutes };
