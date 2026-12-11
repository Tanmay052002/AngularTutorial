import { Routes } from '@angular/router';
import { Login } from './components/auth/login/login';
import { Register } from './components/auth/register/register';
import { Users } from './components/users/users';
import { Todo } from './demo/services/todo/todo';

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
        component: Register
    }, {
        path: "users",           // http://localhost:4200/users
        component: Users
    }, {
        path: "todos",           // http://localhost:4200/todos
        component: Todo
    }, {
        path: "**",           // http://localhost:4200/
        redirectTo: "register",
        pathMatch: 'full'
    }
];
