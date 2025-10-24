
import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router"
import App from "./App"
import HomePage from "./pages/HomePage"
import TodoPage from "./pages/TodoPage"

// Create the root route, to be defined in the App component in App.tsx
const rootRoute = createRootRoute({
    component: App,
})

// Create a route to the home page, defined in the HomePage component in pages/HomePage.tsx
const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: HomePage,
})

// Create a route to the todo page, defined in the TodoPage component in pages/TodoPage.tsx
const todoRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/todo",
    component: TodoPage,
})

// Create the route tree and set up the route instance
const routeTree = rootRoute.addChildren([homeRoute, todoRoute])
export const router = createRouter({ routeTree })

// Register for type safety
declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}