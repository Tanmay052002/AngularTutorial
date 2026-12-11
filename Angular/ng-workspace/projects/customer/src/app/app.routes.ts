import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';
import { Courses } from './courses/component/courses/courses';
import { CourseDetail } from './courses/component/courses/course-detail/course-detail';
import { loginGuard } from './guards/login-guard';
import { exitGuard } from './guards/exit-guard';
import { courseResolver } from './resolvers/course-resolver';

export const routes: Routes = [
    {
        path: "",           // http://localhost:4200/
        redirectTo: "logins",
        pathMatch: 'full'
    },
    {
        path: "login",           // http://localhost:4200/login
        component: Login
    }, {
        path: "register",           // http://localhost:4200/register
        loadComponent: () => import('./components/auth/register/register').then(m => m.Register),
        canDeactivate: [exitGuard]
    }, {
        path: "users",           // http://localhost:4200/users
        // component: Users,
        loadComponent: () => import('./components/users/users').then(m => m.Users),
        canActivate: [loginGuard]
    }, {
        path: "todos",           // http://localhost:4200/todos
        // component: Todo,
        loadComponent: () => import('./demo/services/todo/todo').then(m => m.Todo),

    }, {
        path: "courses",           // http://localhost:4200/courses
        component: Courses,
        children: [
            {
                path: ":courseId",
                component: CourseDetail,
                resolve: {
                    course: courseResolver,
                }
            }  // http://localhost:4200/courses/c003
        ]
    }, {
        path: "**",           // http://localhost:4200/
        redirectTo: "register",
        pathMatch: 'full'
    }
];
