import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';
import { Users } from './components/users/users';
import { Todo } from './demo/services/todo/todo';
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
        component: Register,
        canDeactivate: [exitGuard]
    }, {
        path: "users",           // http://localhost:4200/users
        component: Users,
        canActivate: [loginGuard]
    }, {
        path: "todos",           // http://localhost:4200/todos
        component: Todo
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
