import AdminRouter from '@/admin/router'
import ClientRouter from '@/client/router'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
 routes: [
    {
      path: '/',       // khi user gõ vào /
      redirect: '/admin'  // tự động chuyển hướng sang /admin
    },
    AdminRouter,  // router bên quan ly  //http://localhost:5173/admin
    ClientRouter // router bên kahch hang  // http://localhost:5173/client
  ],
})

export default router
