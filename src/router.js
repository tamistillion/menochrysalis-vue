import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/home.vue'
import MenopauseAcademy from './views/menopause-academy.vue'
import BeginJourney from './views/begin-journey.vue'
import Nutrition from './views/nutrition.vue'
import Exercise from './views/exercise.vue'
import Practitioners from './views/practitioners.vue'
import Pharmacology from './views/pharmacology.vue'
import Supplements from './views/supplements.vue'
import StressReduction from './views/stress-reduction.vue'
import Sleep from './views/sleep.vue'
import GrannysAdvice from './views/grannys-advice.vue'
import PrivacyPolicy from './views/privacy-policy.vue'
import TermsOfService from './views/terms-of-service.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/menopause-academy', name: 'MenopauseAcademy', component: MenopauseAcademy },
    { path: '/begin-journey', name: 'BeginJourney', component: BeginJourney },
    { path: '/nutrition', name: 'Nutrition', component: Nutrition },
    { path: '/exercise', name: 'Exercise', component: Exercise },
    { path: '/practitioners', name: 'Practitioners', component: Practitioners },
    { path: '/pharmacology', name: 'Pharmacology', component: Pharmacology },
    { path: '/supplements', name: 'Supplements', component: Supplements },
    { path: '/stress-reduction', name: 'StressReduction', component: StressReduction },
    { path: '/sleep', name: 'Sleep', component: Sleep },
    { path: '/grannys-sage-advice', name: 'GrannysAdvice', component: GrannysAdvice },
    { path: '/privacy-policy', name: 'PrivacyPolicy', component: PrivacyPolicy },
    { path: '/terms-of-service', name: 'TermsOfService', component: TermsOfService },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router