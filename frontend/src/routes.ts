import Home from './pages/Home.vue';
import Login from './pages/Login.vue';
import Register from './pages/Register.vue';
import Profile from './pages/Profile.vue';
import Diary from './pages/Diary.vue';
import Schedule from './pages/Schedule.vue';
import Grades from './pages/Grades.vue';
import Messages from './pages/Messages.vue';
import News from './pages/News.vue';
import Classes from './pages/Classes.vue';
import Schools from './pages/Schools.vue';
import Edu from './pages/Edu.vue';
import SchoolPortal from './pages/SchoolPortal.vue';

export const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/profile', component: Profile },
  { path: '/diary', component: Diary },
  { path: '/schedule', component: Schedule },
  { path: '/grades', component: Grades },
  { path: '/messages', component: Messages },
  { path: '/news', component: News },
  { path: '/classes', component: Classes },
  { path: '/schools', component: Schools },
  { path: '/edu', component: Edu },
  { path: '/school/:code', component: SchoolPortal },
]; 